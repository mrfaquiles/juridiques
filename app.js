'use strict';

/* ---------- Configuração ---------- */
const CHAVE = 'juridiques:v1';
const PROVA = new Date(2027, 2, 21); // 21/03/2027 (mês começa em 0)
const NIVEL_MAX = 4;
const INTERVALOS = [0, 3, 7, 15, 15]; // dias por nível; no 4 a palavra está dominada
const CATEGORIAS = ['Verbos de comando', 'Pares opostos e pegadinhas', 'Prazo e exceção', 'Conectivos e formais',
  'Administração Pública', 'Tecnologia da Informação', 'Português', 'Direito Constitucional'];
// Matérias de conteúdo: no quiz, as alternativas saem da própria matéria.
const MATERIAS = CATEGORIAS.slice(4);
// Contextos de estudo: cartões, palavra rápida, quiz e lista seguem o que estiver escolhido no Início.
const JURIDIQUES = CATEGORIAS.slice(0, 4);
const FOCOS = {
  juridiques: { nome: 'Juridiquês', categorias: JURIDIQUES },
  portugues: { nome: 'Português', categorias: ['Português'], temRegras: true },
  constitucional: { nome: 'Constitucional', categorias: ['Direito Constitucional'], temRegras: true },
  adm: { nome: 'Adm', categorias: ['Administração Pública'], temRegras: true },
  ti: { nome: 'TI', categorias: ['Tecnologia da Informação'], temRegras: true },
  tudo: { nome: 'Tudo misturado', categorias: CATEGORIAS }
};
// Ordem de entrada das palavras novas em "Tudo misturado": metade juridiquês, metade matérias.
const RODIZIO = [0, 6, 1, 7, 2, 4, 3, 5].map(i => CATEGORIAS[i]);
const ORIGENS = ['CF/88', 'Decreto 1.171', 'Lei 8.429', 'Lei 14.133', 'Lei 9.784', 'LC 101', 'Lei 12.527',
  'Decreto 7.724', 'LGPD', 'Lei 14.540', 'Lei 12.288', 'Marco Civil', 'Lei 8.112', 'Adm. Pública', 'Orçamento', 'Legislação geral', 'Português', 'Gramática', 'Enunciados', 'TI/ISO', 'TI: Hardware', 'TI: Programação', 'TI: Web',
  'TI: Projeto', 'TI: Banco de dados', 'TI: Linux/SO', 'TI: Redes', 'TI: Segurança', 'Gran'];
// Sugestões ao cadastrar; entram no filtro quando houver palavra com a origem.
const BANCAS = ['Cebraspe', 'FGV', 'FCC', 'Vunesp', 'Cesgranrio', 'IBFC', 'Quadrix', 'Instituto AOCP', 'IDECAN', 'Instituto ACCESS'];
const STATUS = ['novo', 'revisando', 'dominado'];
const EFEITOS = {
  permite: 'Permite',
  proibe: 'Proíbe',
  obriga: 'Obriga',
  opcional: 'É opcional ou dispensa',
  excecao: 'Abre exceção ou ressalva',
  prazo: 'Trata de prazo (corre, vence ou se perde)',
  aprovacao: 'Aprova ou confirma',
  negacao: 'Nega, recusa ou desfaz'
};
// Efeitos parecidos nunca aparecem juntos como alternativas, para não haver duas respostas defensáveis.
const PARECIDOS = {
  permite: ['opcional', 'aprovacao', 'excecao', 'prazo'],
  proibe: ['negacao'],
  obriga: ['prazo'],
  opcional: ['permite', 'excecao'],
  excecao: ['permite', 'opcional'],
  prazo: ['obriga', 'negacao', 'permite', 'aprovacao'],
  aprovacao: ['permite', 'prazo'],
  negacao: ['proibe', 'prazo']
};
const EFEITO_OPOSTO = {
  permite: 'proibe', proibe: 'permite', obriga: 'opcional',
  opcional: 'obriga', aprovacao: 'negacao', negacao: 'aprovacao'
};

/* ---------- Utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Meia-noite local de hoje + n dias. */
function inicioDoDia(n = 0) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d.getTime();
}

let relogioAviso;
function avisar(texto) {
  $('#aviso').textContent = texto;
  clearTimeout(relogioAviso);
  relogioAviso = setTimeout(() => { $('#aviso').textContent = ''; }, 3500);
}

/** Diálogo com botões; devolve o valor escolhido ou '' se for cancelado. */
function perguntar(texto, opcoes) {
  const d = $('#dialogo');
  d.innerHTML = `<form method="dialog"><p>${esc(texto)}</p><div class="pilha">${
    opcoes.map(o => `<button class="botao ${o.classe || ''}" value="${o.valor}">${esc(o.rotulo)}</button>`).join('')
  }<button class="botao" value="">Cancelar</button></div></form>`;
  d.returnValue = '';
  d.showModal();
  return new Promise(ok => { d.onclose = () => ok(d.returnValue); });
}

/* ---------- Dados e persistência ---------- */
let estado = { palavras: [], excluidas: [], config: { meta: 5, tema: 'escuro', foco: 'juridiques' }, dia: null };
let base = []; // palavras originais de palavras.json

const foco = () => FOCOS[estado.config.foco];
const noFoco = p => foco().categorias.includes(p.categoria);
const achar = id => estado.palavras.find(p => p.id === id);

/** Garante os campos e tipos de uma palavra vinda de arquivo; devolve null se for inválida. */
function sanear(p) {
  if (!p || typeof p !== 'object') return null;
  const txt = v => (typeof v === 'string' && v.trim()) || null;
  const termo = txt(p.termo), traducao = txt(p.traducao);
  if (!termo || !traducao) return null;
  const nivel = Math.min(NIVEL_MAX, Math.max(0, Math.trunc(Number(p.nivel)) || 0));
  return {
    id: slug(p.id || termo) || slug(termo) || `p-${Date.now()}`,
    termo,
    categoria: CATEGORIAS.includes(p.categoria) ? p.categoria : CATEGORIAS[1],
    origem: txt(p.origem) || 'Gran',
    traducao,
    oposto: txt(p.oposto),
    pegadinha: txt(p.pegadinha),
    dica: txt(p.dica),
    exemplo: txt(p.exemplo),
    efeitoPratico: Object.hasOwn(EFEITOS, p.efeitoPratico) ? p.efeitoPratico : null,
    explicacaoExemplo: txt(p.explicacaoExemplo),
    status: STATUS.includes(p.status) ? p.status : 'novo',
    nivel,
    proximaRevisao: Number(p.proximaRevisao) || 0
  };
}

function lerLista(dados) {
  const lista = Array.isArray(dados) ? dados : dados?.palavras;
  if (!Array.isArray(lista)) return [];
  return [...new Map(lista.map(sanear).filter(Boolean).map(p => [p.id, p])).values()];
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(estado));
  } catch {
    avisar('Não consegui salvar neste aparelho. Exporte um backup em Ajustes.');
  }
}

function carregarSalvo() {
  let bruto = null;
  try {
    bruto = localStorage.getItem(CHAVE);
    if (!bruto) return;
    const s = JSON.parse(bruto);
    estado.palavras = lerLista(s.palavras);
    estado.excluidas = Array.isArray(s.excluidas) ? s.excluidas : [];
    estado.config = { ...estado.config, ...s.config };
    if (!Object.hasOwn(FOCOS, estado.config.foco)) estado.config.foco = 'juridiques';
    estado.dia = s.dia || null;
  } catch {
    // Dados ilegíveis: guarda uma cópia antes de recomeçar, em vez de apagar.
    try { if (bruto) localStorage.setItem(`${CHAVE}:ilegivel`, bruto); } catch { /* sem espaço */ }
  }
}

function carregarFallback() {
  return new Promise(ok => {
    const s = document.createElement('script');
    s.src = './palavras.js';
    s.onload = () => ok(window.PALAVRAS_PADRAO || []);
    s.onerror = () => ok([]);
    document.head.append(s);
  });
}

async function carregarBase() {
  try {
    const r = await fetch('./palavras.json');
    if (!r.ok) throw new Error(r.status);
    base = lerLista(await r.json());
  } catch {
    base = lerLista(await carregarFallback());
  }
}

/** Só acrescenta palavras inéditas: nunca altera as que já existem nem traz de volta as excluídas. */
function mesclarBase() {
  const ids = new Set([...estado.palavras.map(p => p.id), ...estado.excluidas]);
  const ineditas = base.filter(p => !ids.has(p.id));
  estado.palavras.push(...ineditas.map(p => ({ ...p })));
  if (ineditas.length) salvar();
  return ineditas.length;
}

/* ---------- Estudo do dia e repetição espaçada ---------- */
/** Quantas palavras da lista (vistas ou novas de hoje) são do contexto escolhido. A meta vale para cada contexto. */
const doFoco = ids => ids.filter(id => { const p = achar(id); return p && noFoco(p); }).length;

function diaAtual() {
  const hoje = inicioDoDia();
  if (estado.dia?.data !== hoje) estado.dia = { data: hoje, vistas: [], novas: [] };
  if (!Array.isArray(estado.dia.novas)) estado.dia.novas = []; // formato antigo guardava só o total
  return estado.dia;
}

/** Palavras novas na ordem de estudo: primeiro as que você cadastrou, depois um rodízio entre as matérias. */
function novasEmOrdem() {
  const originais = new Set(base.map(p => p.id));
  const doContexto = estado.palavras.filter(noFoco);
  const novas = doContexto.filter(p => p.status === 'novo');
  const suas = base.length ? novas.filter(p => !originais.has(p.id)) : [];
  const filas = Object.fromEntries(CATEGORIAS.map(c => [c, novas.filter(p => p.categoria === c && !suas.includes(p))]));
  const ordem = [...suas];
  const total = novas.length;
  // Continua o rodízio de onde parou, conforme quantas palavras já saíram da lista de novas.
  for (let i = doContexto.length - total; ordem.length < total; i++) {
    const p = filas[RODIZIO[i % RODIZIO.length]].shift();
    if (p) ordem.push(p);
  }
  return ordem;
}

/** Do contexto escolhido: revisões vencidas + palavras novas até completar a meta do dia. */
function pendentes() {
  const agora = Date.now();
  const revisar = estado.palavras.filter(p => noFoco(p) && p.status !== 'novo' && p.proximaRevisao <= agora);
  const vagas = Math.max(0, estado.config.meta - doFoco(diaAtual().novas));
  const novas = novasEmOrdem().slice(0, vagas);
  return [...embaralhar(revisar), ...novas];
}

function avaliar(p, nota) {
  const dia = diaAtual();
  if (p.status === 'novo') dia.novas.push(p.id);
  if (!dia.vistas.includes(p.id)) dia.vistas.push(p.id);

  if (nota === 'errei') p.nivel = 0;
  if (nota === 'acertei') p.nivel = Math.min(NIVEL_MAX, p.nivel + 1);
  p.status = nota === 'acertei' && p.nivel === NIVEL_MAX ? 'dominado' : 'revisando';
  p.proximaRevisao = inicioDoDia({ errei: 0, dificil: 1, acertei: INTERVALOS[p.nivel] }[nota]);
  salvar();
}

/* ---------- Áudio ---------- */
let fala; // referência viva: sem ela o Safari pode cortar a fala no meio
function ouvir(p) {
  if (!('speechSynthesis' in window)) return avisar('Este navegador não lê em voz alta.');
  speechSynthesis.cancel();
  fala = new SpeechSynthesisUtterance(`${p.termo}. ${p.traducao}`);
  fala.lang = 'pt-BR';
  fala.rate = 0.95;
  const voz = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-') === 'pt-BR');
  if (voz) fala.voice = voz;
  speechSynthesis.speak(fala);
}

/* ---------- Partes de tela ---------- */
let telaAtual = 'inicio';

function mostrar(html, tela = telaAtual) {
  telaAtual = tela;
  $('#tela').innerHTML = html;
  document.querySelectorAll('nav button').forEach(b => {
    if (b.dataset.tela === tela) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  atualizarTopo();
  scrollTo(0, 0);
  $('#tela').focus({ preventScroll: true });
}

function atualizarTopo() {
  const dias = Math.round((PROVA - inicioDoDia()) / 864e5);
  const prova = dias > 0 ? `${plural(dias, 'dia', 'dias')} até 21/03/2027`
    : dias === 0 ? 'A prova é hoje. Boa prova!' : 'Prova de 21/03/2027 realizada';
  $('#topo').innerHTML = `<span>${prova}</span><span>${plural(pendentes().length, 'pendente', 'pendentes')} · hoje ${
    doFoco(diaAtual().vistas)} de ${estado.config.meta}</span>`;
}

function detalhes(p) {
  const linha = (nome, valor) => (valor ? `<dt>${nome}</dt><dd>${valor}</dd>` : '');
  return `<dl>${linha('Oposto', esc(p.oposto))}${linha('Pegadinha', esc(p.pegadinha))}${linha('Dica', esc(p.dica))}${
    linha('Exemplo', p.exemplo && destacar(p.exemplo, p.termo))}${linha('Na prática', esc(p.explicacaoExemplo))}</dl>`;
}

/** Marca o termo no exemplo, mesmo flexionado (“deferir” encontra “deferiu”). Devolve HTML seguro. */
function destacar(frase, termo) {
  const palavras = [...frase.matchAll(/[\p{L}\p{N}]+/gu)];
  const alvo = norm(termo).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const pintar = (ini, fim) =>
    `${esc(frase.slice(0, ini))}<mark>${esc(frase.slice(ini, fim))}</mark>${esc(frase.slice(fim))}`;

  for (let i = 0; i + alvo.length <= palavras.length; i++) {
    if (alvo.every((a, k) => norm(palavras[i + k][0]) === a)) {
      const ultima = palavras[i + alvo.length - 1];
      return pintar(palavras[i].index, ultima.index + ultima[0].length);
    }
  }
  if (alvo.length === 1) {
    let melhor = null, maior = 3; // exige ao menos 4 letras iniciais iguais
    for (const m of palavras) {
      const w = norm(m[0]);
      let n = 0;
      while (n < w.length && w[n] === alvo[0][n]) n++;
      if (n > maior) { maior = n; melhor = m; }
    }
    if (melhor) return pintar(melhor.index, melhor.index + melhor[0].length);
  }
  return esc(frase);
}

/* ---------- Início ---------- */
function telaInicio() {
  const n = pendentes().length;
  const atual = estado.config.foco;
  const nome = atual === 'tudo' ? 'tudo' : foco().nome;
  const agora = Date.now();
  const chips = Object.entries(FOCOS).map(([id, f]) => {
    const revisar = estado.palavras.filter(p => f.categorias.includes(p.categoria) && p.status !== 'novo' && p.proximaRevisao <= agora).length;
    return `<button class="botao" data-acao="foco" data-foco="${id}" aria-pressed="${id === atual}">${f.nome}${
      revisar ? `<small>${plural(revisar, 'revisão', 'revisões')}</small>` : ''}</button>`;
  }).join('');
  mostrar(`
    <h1>${n ? `${plural(n, 'palavra', 'palavras')} de ${nome} para hoje` : `${nome}: tudo em dia por hoje`}</h1>
    <div class="pilha">
      <button class="botao principal" data-acao="${n ? 'ir' : 'adiantar'}" data-tela="cartoes">${n ? 'Estudar agora' : 'Adiantar mais palavras'}</button>
      <button class="botao" data-acao="rapida">Palavra rápida<small>Uma palavra pendente ou difícil de ${nome}</small></button>
      <button class="botao" data-acao="ir" data-tela="quiz">Fazer um quiz</button>
      <button class="botao" data-acao="nova">Cadastrar palavra<small>Para termos que você errou em qualquer banca</small></button>
    </div>
    <h2 class="assuntos">Estudar por matéria</h2>
    <p class="suave pequeno">Tudo acima segue o que você escolher aqui.</p>
    <div class="contextos">${chips}</div>
    ${foco().temRegras ? `<button class="botao regras" data-acao="materia" data-m="${atual}">Regras e assuntos de ${nome}</button>` : ''}`, 'inicio');
}

/* ---------- Cartões ---------- */
let sessao = { fila: [], virada: false, feitas: new Set(), rapida: false };

function iniciarSessao(ids, rapida = false) {
  sessao = { fila: ids, virada: false, feitas: new Set(), rapida };
  telaCartao();
}

function telaCartao() {
  while (sessao.fila.length && !achar(sessao.fila[0])) sessao.fila.shift();
  const p = achar(sessao.fila[0]);
  if (!p) return telaFimSessao();

  const legenda = sessao.rapida ? `Palavra rápida · ${foco().nome}` : plural(sessao.fila.length, 'cartão restante', 'cartões restantes');
  if (!sessao.virada) {
    return mostrar(`
      <p class="suave">${legenda}</p>
      <button class="cartao frente" data-acao="virar">
        <span class="termo">${esc(p.termo)}</span>
        <span class="suave">Toque para ver o significado</span>
      </button>`, 'cartoes');
  }
  const dias = INTERVALOS[Math.min(NIVEL_MAX, p.nivel + 1)];
  mostrar(`
    <p class="suave">${legenda}</p>
    <article class="cartao">
      <h1 class="termo">${esc(p.termo)}</h1>
      <p class="traducao">${esc(p.traducao)}</p>
      ${detalhes(p)}
      <p class="suave pequeno">${esc(p.categoria)} · ${esc(p.origem)}</p>
      <button class="botao" data-acao="ouvir" data-id="${esc(p.id)}">Ouvir</button>
    </article>
    <div class="lado fixo">
      <button class="botao" data-acao="nota" data-nota="errei">Errei<small>volta hoje</small></button>
      <button class="botao" data-acao="nota" data-nota="dificil">Difícil<small>amanhã</small></button>
      <button class="botao principal" data-acao="nota" data-nota="acertei">Acertei<small style="color:inherit">em ${dias} dias</small></button>
    </div>`, 'cartoes');
}

function telaFimSessao() {
  const n = sessao.feitas.size;
  const outra = sessao.rapida
    ? '<button class="botao principal" data-acao="rapida">Outra palavra</button>'
    : '<button class="botao principal" data-acao="adiantar">Adiantar mais palavras</button>';
  mostrar(`
    <h1>${sessao.rapida ? 'Palavra registrada' : n ? `Sessão concluída: ${plural(n, 'palavra', 'palavras')}` : 'Nenhuma palavra pendente'}</h1>
    <p class="suave">Seu progresso está salvo neste aparelho.</p>
    <div class="pilha">${outra}
      <button class="botao" data-acao="ir" data-tela="inicio">Voltar ao início</button>
    </div>`, 'cartoes');
}

/* ---------- Quiz ---------- */
let quiz = null;

const servePara = {
  vocabulario: () => true,
  interpretacao: p => p.exemplo && p.efeitoPratico && p.explicacaoExemplo
};

function telaQuiz() {
  const bloco = (modo, titulo, texto) => `
    <section>
      <h2>${titulo}</h2>
      <p class="suave">${texto}</p>
      <div class="lado">
        <button class="botao" data-acao="comecarQuiz" data-modo="${modo}" data-qtd="5">5 perguntas</button>
        <button class="botao" data-acao="comecarQuiz" data-modo="${modo}" data-qtd="10">10 perguntas</button>
      </div>
    </section>`;
  const atual = estado.config.foco;
  const comInterpretacao = estado.palavras.some(p => noFoco(p) && servePara.interpretacao(p));
  mostrar(`<h1>Quiz</h1>
    <label>Matéria<select id="focoQuiz">${Object.entries(FOCOS).map(([id, f]) =>
      `<option value="${id}" ${id === atual ? 'selected' : ''}>${f.nome}</option>`).join('')}</select></label>${
    foco().temRegras ? `
    <section>
      <h2>Regras e questões</h2>
      <p class="suave">Perguntas de todos os assuntos da matéria.</p>
      <div class="lado">
        <button class="botao" data-acao="testar" data-m="${atual}" data-qtd="5">5 perguntas</button>
        <button class="botao" data-acao="testar" data-m="${atual}" data-qtd="10">10 perguntas</button>
      </div>
    </section>` : ''}${
    bloco('vocabulario', 'Vocabulário', 'Escolha o significado certo ou o oposto do termo.')}${
    comInterpretacao ? bloco('interpretacao', 'Interpretação de enunciado', 'Leia a frase e diga o que o termo faz: permite, proíbe, obriga…') : ''}`, 'quiz');
}

/** Até 3 alternativas erradas, sem repetir texto nem usar termos com sentido próximo ao da resposta. */
function erradasVocabulario(p, tipo, certa) {
  const bloco = c => (MATERIAS.includes(c) ? c : 'vocabulário');
  const mesmoBloco = estado.palavras.filter(o => o.id !== p.id && bloco(o.categoria) === bloco(p.categoria));
  const outras = embaralhar(mesmoBloco.length >= 3 ? mesmoBloco : estado.palavras.filter(o => o.id !== p.id));
  const par = outras.find(o => p.oposto && norm(o.termo) === norm(p.oposto));
  let candidatas;
  if (tipo === 'oposto') {
    // Termos com o mesmo efeito do enunciado parecem plausíveis, mas não são o oposto dele.
    const mesmo = outras.filter(o => p.efeitoPratico && o.efeitoPratico === p.efeitoPratico);
    const resto = outras.filter(o => o.efeitoPratico !== EFEITO_OPOSTO[p.efeitoPratico]);
    const raiz = norm(certa).slice(0, 6); // evita “Prescrever” ao lado de “Prescritível”
    candidatas = [...mesmo, ...resto]
      .filter(o => o !== par && norm(o.oposto) !== norm(p.termo) && !norm(o.termo).startsWith(raiz))
      .map(o => o.termo);
  } else {
    const longe = outras.filter(o => o.efeitoPratico !== p.efeitoPratico && !PARECIDOS[p.efeitoPratico]?.includes(o.efeitoPratico));
    candidatas = [par, ...longe, ...outras].filter(Boolean).map(o => o.traducao);
  }
  const usadas = new Set([norm(certa), norm(p.termo)]);
  return candidatas.filter(t => !usadas.has(norm(t)) && usadas.add(norm(t))).slice(0, 3);
}

function montarPergunta(p, modo) {
  let titulo, certa, erradas;
  if (modo === 'interpretacao') {
    titulo = `Nesta frase, qual é o efeito prático do trecho com “${p.termo}”?`;
    certa = EFEITOS[p.efeitoPratico];
    erradas = embaralhar(Object.keys(EFEITOS)
      .filter(e => e !== p.efeitoPratico && !PARECIDOS[p.efeitoPratico].includes(e))).slice(0, 3).map(e => EFEITOS[e]);
  } else {
    const tipo = p.oposto && Math.random() < 0.5 ? 'oposto' : 'significado';
    titulo = tipo === 'oposto' ? `Qual é o oposto de “${p.termo}”?` : `O que significa “${p.termo}”?`;
    certa = tipo === 'oposto' ? p.oposto : p.traducao;
    erradas = erradasVocabulario(p, tipo, certa);
  }
  return { p, titulo, certa, opcoes: embaralhar([certa, ...erradas]), resposta: null };
}

function telaPergunta() {
  const q = quiz.itens[quiz.i];
  const respondida = q.resposta !== null;
  const acertou = q.resposta === q.certa;
  const opcoes = q.opcoes.map((o, i) => {
    const classe = !respondida ? '' : o === q.certa ? 'certa' : o === q.resposta ? 'errada' : '';
    const selo = classe === 'certa' ? '<b>Resposta certa</b>' : classe === 'errada' ? '<b>Sua resposta</b>' : '';
    return `<button class="botao opcao ${classe}" data-acao="responder" data-i="${i}" ${respondida ? 'disabled' : ''}>${selo}${esc(o)}</button>`;
  }).join('');
  const { p } = q;
  const retorno = !respondida ? '' : `
    <div class="retorno">
      <h2 class="${acertou ? 'txt-certo' : 'txt-errado'}">${acertou ? 'Certo' : 'Não foi dessa vez'}</h2>
      ${quiz.modo === 'interpretacao' ? `<p>${esc(p.explicacaoExemplo)}</p>` : ''}
      <p><strong>${esc(p.termo)}:</strong> ${esc(p.traducao)}</p>
      ${p.pegadinha ? `<p class="suave">${esc(p.pegadinha)}</p>` : ''}
    </div>
    <div class="fixo"><button class="botao principal" data-acao="proxima">${
      quiz.i + 1 < quiz.itens.length ? 'Próxima' : 'Ver resultado'}</button></div>`;
  const y = scrollY;
  mostrar(`
    <p class="suave">Pergunta ${quiz.i + 1} de ${quiz.itens.length}</p>
    ${quiz.modo === 'interpretacao' ? `<p class="frase">${destacar(p.exemplo, p.termo)}</p>` : ''}
    <h1>${esc(q.titulo)}</h1>
    <div class="pilha">${opcoes}</div>${retorno}`, 'quiz');
  if (respondida) {
    scrollTo(0, y);
    $('.retorno').scrollIntoView({ block: 'center' });
    $('.fixo button').focus({ preventScroll: true });
  }
}

function telaResultado() {
  const erros = quiz.itens.filter(q => q.resposta !== q.certa);
  mostrar(`
    <h1>${quiz.itens.length - erros.length} de ${quiz.itens.length} certas</h1>
    ${erros.length ? `<p class="suave">Vale rever:</p><dl>${
      erros.map(q => `<dt>${esc(q.p.termo)}</dt><dd>${esc(q.p.traducao)}</dd>`).join('')}</dl>` : ''}
    <div class="pilha">
      ${erros.length ? '<button class="botao principal" data-acao="reverErros">Rever em cartões</button>' : ''}
      <button class="botao" data-acao="ir" data-tela="quiz">Novo quiz</button>
      <button class="botao" data-acao="ir" data-tela="inicio">Voltar ao início</button>
    </div>`, 'quiz');
}

/* ---------- Dicionário ---------- */
const TODO_JURIDIQUES = 'Juridiquês (todas)';
const filtro = { busca: '', categoria: TODO_JURIDIQUES, status: '', origem: '' };

/** Troca o contexto e já deixa a lista de palavras filtrada por ele. */
function mudarFoco(id) {
  estado.config.foco = id;
  filtro.categoria = filtroDoFoco();
  salvar();
}
const filtroDoFoco = () => ({ juridiques: TODO_JURIDIQUES, tudo: '' }[estado.config.foco] ?? foco().categorias[0]);

const opcoesHtml = (lista, atual, vazio) =>
  (vazio === undefined ? '' : `<option value="">${vazio}</option>`) +
  lista.map(o => `<option value="${esc(o)}" ${o === atual ? 'selected' : ''}>${esc(o)}</option>`).join('');

const todasOrigens = () => [...new Set([...ORIGENS, ...estado.palavras.map(p => p.origem)])];

function telaDicionario() {
  mostrar(`
    <h1>Palavras</h1>
    <button class="botao" data-acao="nova" style="margin-bottom:1rem">Cadastrar palavra</button>
    <div class="filtros">
      <label>Buscar<input type="search" data-filtro="busca" value="${esc(filtro.busca)}" autocomplete="off" autocapitalize="none" enterkeyhint="search"></label>
      <label>Categoria<select data-filtro="categoria">${opcoesHtml([TODO_JURIDIQUES, ...CATEGORIAS], filtro.categoria, 'Todas')}</select></label>
      <label>Status<select data-filtro="status">${opcoesHtml(STATUS, filtro.status, 'Todos')}</select></label>
      <label>Origem<select data-filtro="origem">${opcoesHtml(todasOrigens(), filtro.origem, 'Todas')}</select></label>
    </div>
    <div id="lista"></div>`, 'dicionario');
  listar();
}

function listar() {
  const busca = norm(filtro.busca);
  const achadas = estado.palavras
    .filter(p => ['status', 'origem'].every(c => !filtro[c] || p[c] === filtro[c]))
    .filter(p => !filtro.categoria || p.categoria === filtro.categoria ||
      (filtro.categoria === TODO_JURIDIQUES && JURIDIQUES.includes(p.categoria)))
    .filter(p => !busca || norm([p.termo, p.traducao, p.oposto, p.pegadinha, p.dica].join(' ')).includes(busca))
    .sort((a, b) => a.termo.localeCompare(b.termo, 'pt-BR'));
  // Quem tem a busca no próprio termo aparece primeiro.
  if (busca) achadas.sort((a, b) => norm(b.termo).includes(busca) - norm(a.termo).includes(busca));

  $('#lista').innerHTML = `<p class="suave" role="status">${
    achadas.length ? plural(achadas.length, 'palavra', 'palavras') : 'Nenhuma palavra com esses filtros.'}</p>${
    achadas.map(p => `
      <details>
        <summary><span class="linha"><strong>${esc(p.termo)}</strong><span>${p.status}</span></span>${esc(p.traducao)}</summary>
        <div class="detalhe">
          ${detalhes(p)}
          <p class="suave pequeno">${esc(p.categoria)} · ${esc(p.origem)}</p>
          <div class="lado">
            <button class="botao" data-acao="ouvir" data-id="${esc(p.id)}">Ouvir</button>
            <button class="botao" data-acao="editar" data-id="${esc(p.id)}">Editar</button>
            <button class="botao perigo" data-acao="excluir" data-id="${esc(p.id)}">Excluir</button>
          </div>
        </div>
      </details>`).join('')}`;
}

function telaFormulario(p = {}) {
  const campo = (nome, rotulo, extra = '') =>
    `<label>${rotulo}<input name="${nome}" value="${esc(p[nome])}" autocomplete="off" ${extra}></label>`;
  const area = (nome, rotulo) => `<label>${rotulo}<textarea name="${nome}">${esc(p[nome])}</textarea></label>`;
  mostrar(`
    <h1>${p.id ? 'Editar palavra' : 'Cadastrar palavra'}</h1>
    <form id="formulario" data-id="${esc(p.id)}">
      ${campo('termo', 'Termo', 'required')}
      ${campo('traducao', 'Significado simples', 'required')}
      <label>Categoria<select name="categoria">${opcoesHtml(CATEGORIAS, p.categoria || (foco().categorias.length === 1 ? foco().categorias[0] : CATEGORIAS[1]))}</select></label>
      <label>Origem (lei, matéria ou banca)<input name="origem" list="origens" value="${esc(p.origem || 'Gran')}" autocomplete="off"></label>
      <datalist id="origens">${opcoesHtml([...new Set([...todasOrigens(), ...BANCAS])])}</datalist>
      ${campo('oposto', 'Oposto (opcional)')}
      ${area('pegadinha', 'Pegadinha (opcional)')}
      ${campo('dica', 'Dica de memória (opcional)')}
      <p class="suave">Preencha os três campos abaixo para a palavra entrar no quiz de interpretação.</p>
      ${area('exemplo', 'Frase de exemplo com o termo')}
      <label>Efeito prático na frase<select name="efeitoPratico"><option value="">Não definido</option>${
        Object.entries(EFEITOS).map(([k, v]) => `<option value="${k}" ${k === p.efeitoPratico ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      ${area('explicacaoExemplo', 'Explicação da frase')}
      <div class="pilha">
        <button class="botao principal">Salvar palavra</button>
        <button type="button" class="botao" data-acao="ir" data-tela="dicionario">Cancelar</button>
      </div>
    </form>`, 'dicionario');
}

function salvarFormulario(form) {
  const dados = Object.fromEntries(new FormData(form));
  const atual = achar(form.dataset.id);
  const nova = sanear({ ...atual, ...dados, id: atual?.id || slug(dados.termo) });
  if (!nova) return avisar('Preencha o termo e o significado.');
  if (estado.palavras.some(p => p !== atual && (p.id === nova.id || norm(p.termo) === norm(nova.termo)))) {
    return avisar(`“${nova.termo}” já está cadastrada. Edite a palavra existente.`);
  }
  if (atual) Object.assign(atual, nova);
  else estado.palavras.unshift(nova); // as suas palavras entram na frente da fila de novas
  salvar();
  telaDicionario();
  avisar('Palavra salva.');
}

/* ---------- Ajustes e backup ---------- */
function telaAjustes() {
  const claro = estado.config.tema === 'claro';
  mostrar(`
    <h1>Ajustes</h1>
    <section>
      <label>Meta diária de palavras<input type="number" id="meta" inputmode="numeric" min="1" max="50" value="${estado.config.meta}"></label>
      <button class="botao" data-acao="tema">Usar tema ${claro ? 'escuro' : 'claro'}</button>
    </section>
    <section>
      <h2>Backup</h2>
      <p class="suave">O progresso fica só neste aparelho. Exporte de vez em quando e guarde o arquivo no app Arquivos.</p>
      <div class="pilha">
        <button class="botao" data-acao="exportar">Exportar JSON</button>
        <button class="botao" data-acao="importar">Importar JSON</button>
        ${estado.excluidas.length ? `<button class="botao" data-acao="restaurar">Restaurar palavras iniciais excluídas (${estado.excluidas.length})</button>` : ''}
      </div>
      <input type="file" id="arquivo" accept=".json,application/json" hidden>
    </section>`, 'ajustes');
}

function aplicarTema() {
  const claro = estado.config.tema === 'claro';
  document.documentElement.dataset.tema = claro ? 'claro' : 'escuro';
  $('meta[name="theme-color"]').content = claro ? '#f3f5f6' : '#12171b';
}

async function exportar() {
  const d = new Date();
  const data = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  const arquivo = new File([JSON.stringify(estado.palavras, null, 2)], `juridiques-${data}.json`, { type: 'application/json' });
  // No iPhone, a folha de compartilhamento oferece "Salvar em Arquivos".
  if (navigator.canShare?.({ files: [arquivo] })) {
    try {
      return await navigator.share({ files: [arquivo] });
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(arquivo);
  a.download = arquivo.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  avisar('Backup exportado.');
}

async function importar(arquivo) {
  let lista = [];
  try { lista = lerLista(JSON.parse(await arquivo.text())); } catch { /* tratado abaixo */ }
  if (!lista.length) return avisar('Este arquivo não tem palavras no formato do app. Nada foi alterado.');

  const modo = await perguntar(`O arquivo tem ${plural(lista.length, 'palavra', 'palavras')}. Juntar atualiza as repetidas e mantém as demais. Como importar?`, [
    { valor: 'juntar', rotulo: 'Juntar com as atuais', classe: 'principal' },
    { valor: 'substituir', rotulo: 'Substituir tudo pelo arquivo', classe: 'perigo' }
  ]);
  if (!modo) return;

  if (modo === 'substituir') {
    estado.palavras = lista;
  } else {
    for (const p of lista) {
      const atual = achar(p.id);
      if (!atual) { estado.palavras.push(p); continue; }
      // Arquivo sem progresso não zera o progresso que já existe aqui.
      const { status, nivel, proximaRevisao } = p.status === 'novo' ? atual : p;
      Object.assign(atual, p, { status, nivel, proximaRevisao });
    }
  }
  const ids = new Set(estado.palavras.map(p => p.id));
  estado.excluidas = modo === 'substituir'
    ? base.filter(p => !ids.has(p.id)).map(p => p.id)
    : estado.excluidas.filter(id => !ids.has(id));
  salvar();
  telaAjustes();
  avisar(`${plural(lista.length, 'palavra importada', 'palavras importadas')}.`);
}

/* ---------- Ações dos botões ---------- */
const telas = {
  inicio: telaInicio,
  cartoes: () => iniciarSessao(pendentes().map(p => p.id)),
  quiz: telaQuiz,
  dicionario: telaDicionario,
  ajustes: telaAjustes
};

const acoes = {
  ir: d => telas[d.tela](),
  virar: () => { sessao.virada = true; telaCartao(); },
  ouvir: d => ouvir(achar(d.id)),
  nota: ({ nota }) => {
    const id = sessao.fila.shift();
    avaliar(achar(id), nota);
    sessao.feitas.add(id);
    if (nota === 'errei' && !sessao.rapida) sessao.fila.push(id);
    sessao.virada = false;
    telaCartao();
  },
  rapida: () => {
    const dificeis = estado.palavras.filter(p => noFoco(p) && p.status === 'revisando' && p.nivel <= 1);
    let opcoes = [...new Set([...pendentes(), ...dificeis])];
    if (!opcoes.length) opcoes = estado.palavras.filter(noFoco);
    if (!opcoes.length) return avisar('Não há palavras neste contexto. Cadastre uma primeiro.');
    const ultima = [...sessao.feitas].pop();
    const semRepetir = opcoes.filter(p => p.id !== ultima);
    iniciarSessao([embaralhar(semRepetir.length ? semRepetir : opcoes)[0].id], true);
  },
  adiantar: () => {
    const novas = novasEmOrdem();
    const proximas = estado.palavras.filter(p => noFoco(p) && p.status !== 'novo').sort((a, b) => a.proximaRevisao - b.proximaRevisao);
    iniciarSessao([...novas, ...proximas].slice(0, estado.config.meta).map(p => p.id));
  },
  comecarQuiz: ({ modo, qtd }) => {
    const aptas = estado.palavras.filter(p => noFoco(p) && servePara[modo](p));
    if (aptas.length < 4) return avisar('O quiz precisa de pelo menos 4 palavras completas.');
    quiz = { modo, i: 0, itens: embaralhar(aptas).slice(0, Number(qtd)).map(p => montarPergunta(p, modo)) };
    telaPergunta();
  },
  responder: d => {
    const q = quiz.itens[quiz.i];
    q.resposta = q.opcoes[d.i];
    telaPergunta();
  },
  proxima: () => {
    quiz.i++;
    if (quiz.i < quiz.itens.length) telaPergunta(); else telaResultado();
  },
  reverErros: () => iniciarSessao(quiz.itens.filter(q => q.resposta !== q.certa).map(q => q.p.id)),
  foco: d => {
    const y = scrollY;
    mudarFoco(d.foco);
    telaInicio();
    scrollTo(0, y);
    $(`[data-foco="${d.foco}"]`).focus({ preventScroll: true });
  },
  nova: () => telaFormulario(),
  editar: d => telaFormulario(achar(d.id)),
  excluir: async d => {
    const p = achar(d.id);
    const ok = await perguntar(`Excluir “${p.termo}” e o progresso dela?`, [{ valor: 'sim', rotulo: 'Excluir palavra', classe: 'perigo' }]);
    if (!ok) return;
    estado.palavras = estado.palavras.filter(x => x.id !== p.id);
    if (base.some(b => b.id === p.id)) estado.excluidas.push(p.id);
    salvar();
    listar();
    atualizarTopo();
    avisar('Palavra excluída.');
  },
  tema: () => {
    estado.config.tema = estado.config.tema === 'claro' ? 'escuro' : 'claro';
    salvar();
    aplicarTema();
    telaAjustes();
  },
  exportar,
  importar: () => $('#arquivo').click(),
  restaurar: () => {
    estado.excluidas = [];
    const n = mesclarBase();
    salvar();
    telaAjustes();
    avisar(`${plural(n, 'palavra restaurada', 'palavras restauradas')}.`);
  }
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-acao]');
  if (b) acoes[b.dataset.acao](b.dataset);
});
document.addEventListener('input', e => {
  const campo = e.target.dataset.filtro;
  if (campo) { filtro[campo] = e.target.value; listar(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'meta') {
    estado.config.meta = Math.min(50, Math.max(1, Math.trunc(Number(e.target.value)) || 5));
    e.target.value = estado.config.meta;
    salvar();
    atualizarTopo();
    avisar('Meta salva.');
  }
  if (e.target.id === 'focoQuiz') { mudarFoco(e.target.value); telaQuiz(); }
  if (e.target.id === 'arquivo' && e.target.files[0]) {
    importar(e.target.files[0]);
    e.target.value = '';
  }
});
document.addEventListener('submit', e => {
  if (e.target.id === 'formulario') { e.preventDefault(); salvarFormulario(e.target); }
});
// O iPhone mantém o app aberto por dias: ao voltar, atualiza a contagem.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (telaAtual === 'inicio') telaInicio(); else atualizarTopo();
});

/* ---------- Partida ---------- */
(async function iniciar() {
  carregarSalvo();
  filtro.categoria = filtroDoFoco();
  aplicarTema();
  const jaTinha = estado.palavras.length > 0;
  if (jaTinha) telaInicio(); // abre na hora; as novidades chegam em seguida
  await carregarBase();
  const novidades = mesclarBase();
  if (!jaTinha || (novidades && telaAtual === 'inicio')) telaInicio();
  else atualizarTopo();

  navigator.storage?.persist?.().catch(() => {});
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
