'use strict';
// Área "Estudar por matéria": regras e quiz por assunto. Usa as funções de app.js e o conteúdo de materias.js.
// O progresso fica em uma chave própria e não mexe nas palavras.
const CHAVE_ESTUDO = 'juridiques:estudo:v1';
let feito = {}; // id da pergunta → acertos seguidos (0 = errou na última vez)
try { feito = JSON.parse(localStorage.getItem(CHAVE_ESTUDO)) || {}; } catch { /* começa vazio */ }

/** Junta treinos, pares e questões de um assunto em uma lista única de perguntas. */
function perguntasDo(topico) {
  const lista = [];
  const juntar = (tipo, texto, certa, erradas, porque) =>
    lista.push({ id: slug(`${topico.id} ${tipo} ${texto} ${tipo === 'questao' ? '' : certa}`), texto, certa, erradas, porque });

  for (const t of topico.treinos || []) {
    for (const [certa, itens] of Object.entries(t.grupos)) {
      const outras = Object.keys(t.grupos).filter(g => g !== certa);
      itens.forEach(i => juntar('treino', t.pergunta.replace('{}', i), certa, outras, null));
    }
  }
  (topico.pares || []).forEach(([certa, errada, porque]) => juntar('par', 'Qual é a forma correta?', certa, [errada], porque));
  (topico.questoes || []).forEach(([texto, certa, erradas, porque]) => juntar('questao', texto, certa, erradas, porque));
  return lista;
}

const erradasDe = lista => lista.filter(q => feito[q.id] === 0);
const todasDe = materia => materia.topicos.flatMap(perguntasDo);

/** Sorteia dando preferência a: erradas, nunca vistas e menos acertadas. */
function sortear(lista, qtd) {
  const peso = q => (feito[q.id] === 0 ? 0 : feito[q.id] ?? 0.5);
  return embaralhar(lista).sort((a, b) => peso(a) - peso(b)).slice(0, qtd);
}

/* ---------- Telas ---------- */
let teste = null;

function telaMateria(m) {
  const materia = ESTUDO[m];
  const erros = erradasDe(todasDe(materia)).length;
  mostrar(`
    <h1>${esc(materia.nome)}</h1>
    <div class="pilha">
      <button class="botao principal" data-acao="testar" data-m="${m}" data-qtd="10">Quiz misturado<small style="color:inherit">10 perguntas de todos os assuntos</small></button>
      ${erros ? `<button class="botao" data-acao="testar" data-m="${m}" data-qtd="10" data-erros="1">Refazer o que errei<small>${plural(erros, 'pergunta', 'perguntas')}</small></button>` : ''}
    </div>
    <h2 class="assuntos">Assuntos</h2>
    <div class="pilha">${materia.topicos.map(t => {
      const lista = perguntasDo(t);
      const certas = lista.filter(q => feito[q.id] > 0).length;
      return `<button class="botao opcao" data-acao="topico" data-m="${m}" data-t="${t.id}"><strong>${esc(t.nome)}</strong><small>${certas} de ${lista.length} perguntas acertadas</small></button>`;
    }).join('')}
      <button class="botao" data-acao="ir" data-tela="inicio">Voltar ao início</button>
    </div>`, 'materia');
}

function telaTopico(m, id) {
  const t = ESTUDO[m].topicos.find(x => x.id === id);
  mostrar(`
    <p class="suave">${esc(ESTUDO[m].nome)}</p>
    <h1>${esc(t.nome)}</h1>
    ${t.regras.map(([titulo, regra, exemplo, cuidado]) => `
      <article class="regra">
        <h2>${esc(titulo)}</h2>
        <p>${esc(regra)}</p>
        ${exemplo ? `<p class="exemplo">${esc(exemplo)}</p>` : ''}
        ${cuidado ? `<p class="cuidado"><strong>Atenção:</strong> ${esc(cuidado)}</p>` : ''}
      </article>`).join('')}
    <button class="botao" data-acao="materia" data-m="${m}">Voltar aos assuntos</button>
    <div class="lado fixo">
      <button class="botao principal" data-acao="testar" data-m="${m}" data-t="${id}" data-qtd="5">Quiz de 5</button>
      <button class="botao principal" data-acao="testar" data-m="${m}" data-t="${id}" data-qtd="10">Quiz de 10</button>
    </div>`, 'materia');
}

function telaQuestao() {
  const q = teste.itens[teste.i];
  const respondida = q.resposta !== undefined;
  const acertou = q.resposta === q.certa;
  mostrar(`
    <p class="suave">Pergunta ${teste.i + 1} de ${teste.itens.length}</p>
    <h1>${esc(q.texto)}</h1>
    <div class="pilha">${q.opcoes.map((o, i) => {
      const classe = !respondida ? '' : o === q.certa ? 'certa' : o === q.resposta ? 'errada' : '';
      const selo = classe === 'certa' ? '<b>Resposta certa</b>' : classe === 'errada' ? '<b>Sua resposta</b>' : '';
      return `<button class="botao opcao ${classe}" data-acao="marcar" data-i="${i}" ${respondida ? 'disabled' : ''}>${selo}${esc(o)}</button>`;
    }).join('')}</div>
    ${respondida ? `
      <div class="retorno">
        <h2 class="${acertou ? 'txt-certo' : 'txt-errado'}">${acertou ? 'Certo' : 'Não foi dessa vez'}</h2>
        ${q.porque ? `<p>${esc(q.porque)}</p>` : ''}
      </div>
      <div class="fixo"><button class="botao principal" data-acao="seguir">${teste.i + 1 < teste.itens.length ? 'Próxima' : 'Ver resultado'}</button></div>` : ''}`, 'materia');
  if (respondida) {
    $('.retorno').scrollIntoView({ block: 'center' });
    $('.fixo button').focus({ preventScroll: true });
  }
}

function telaNota() {
  const erros = teste.itens.filter(q => q.resposta !== q.certa);
  const { m, t } = teste;
  mostrar(`
    <h1>${teste.itens.length - erros.length} de ${teste.itens.length} certas</h1>
    ${erros.length ? `<p class="suave">Vale rever. Essas voltam primeiro no próximo quiz:</p><dl>${
      erros.map(q => `<dt>${esc(q.texto)}</dt><dd><strong>${esc(q.certa)}</strong>${q.porque ? `<br>${esc(q.porque)}` : ''}</dd>`).join('')}</dl>` : ''}
    <div class="pilha">
      <button class="botao principal" data-acao="testar" data-m="${m}" ${t ? `data-t="${t}"` : ''} data-qtd="${teste.qtd}">Novo quiz</button>
      ${t ? `<button class="botao" data-acao="topico" data-m="${m}" data-t="${t}">Rever as regras</button>` : ''}
      <button class="botao" data-acao="materia" data-m="${m}">Voltar aos assuntos</button>
    </div>`, 'materia');
}

/* ---------- Ações ---------- */
Object.assign(acoes, {
  materia: d => telaMateria(d.m),
  topico: d => telaTopico(d.m, d.t),
  testar: ({ m, t, qtd, erros }) => {
    const materia = ESTUDO[m];
    let lista = t ? perguntasDo(materia.topicos.find(x => x.id === t)) : todasDe(materia);
    if (erros) lista = erradasDe(lista);
    // No quiz misturado, sorteia o assunto primeiro para os maiores não dominarem.
    const itens = t || erros ? sortear(lista, Number(qtd))
      : embaralhar(materia.topicos).slice(0, Number(qtd)).map(x => sortear(perguntasDo(x), 1)[0]);
    while (!t && !erros && itens.length < Number(qtd)) {
      const extra = sortear(lista.filter(q => !itens.some(i => i.id === q.id)), 1)[0];
      if (!extra) break;
      itens.push(extra);
    }
    teste = { m, t, qtd, i: 0, itens: itens.map(q => ({ ...q, opcoes: embaralhar([q.certa, ...embaralhar(q.erradas).slice(0, 3)]) })) };
    telaQuestao();
  },
  marcar: d => {
    const q = teste.itens[teste.i];
    q.resposta = q.opcoes[d.i];
    feito[q.id] = q.resposta === q.certa ? (feito[q.id] || 0) + 1 : 0;
    try { localStorage.setItem(CHAVE_ESTUDO, JSON.stringify(feito)); } catch { avisar('Não consegui salvar o resultado neste aparelho.'); }
    telaQuestao();
  },
  seguir: () => {
    teste.i++;
    if (teste.i < teste.itens.length) telaQuestao(); else telaNota();
  }
});
