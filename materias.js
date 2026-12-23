// Conteúdo de estudo por matéria.
// regras:   [título, regra, exemplos, cuidado/exceção ou null]
// treinos:  { pergunta com {}, grupos: { resposta: [itens] } } → uma pergunta por item
// pares:    [forma certa, forma errada, motivo] → "Qual é a forma correta?"
// questoes: [pergunta, resposta certa, [erradas], explicação]
const ESTUDO = {};

ESTUDO.portugues = { nome: 'Português', topicos: [
{ id: 'acentuacao', nome: 'Acentuação', regras: [
  ['Primeiro passo', 'Ache a sílaba tônica (a mais forte). Última = oxítona. Penúltima = paroxítona. Antepenúltima = proparoxítona.', 'ca-FÉ · FÁ-cil · MÉ-di-co', 'Nem toda sílaba tônica leva acento: “casa” tem tônica (CA), mas não tem acento gráfico.'],
  ['Proparoxítonas', 'Todas são acentuadas, sem exceção.', 'médico, lâmpada, público, árvore, técnico', null],
  ['Oxítonas', 'Acentuam-se as terminadas em A, E, O (com ou sem S), EM e ENS.', 'sofá, café, cipós, também, parabéns', 'Terminadas em I, U, R, Z ou L não levam acento por essa regra: aqui, caju, amor, feliz, papel.'],
  ['Monossílabos tônicos', 'Acentuam-se os terminados em A, E, O (com ou sem S).', 'pá, pé, pó, três, mês, já', 'Terminados em EM, I ou U não levam: bem, trem, ti, nu.'],
  ['Paroxítonas', 'Acentuam-se as terminadas em L, N, R, X, PS, Ã, ÃO, I, IS, US, UM, UNS, ON e em ditongo.', 'fácil, hífen, caráter, tórax, bíceps, ímã, órgão, júri, vírus, álbum, história', 'Terminadas em ENS não levam: hifens, itens, jovens. Por isso: hífen (com) e hifens (sem). Terminadas em A, E, O e EM também não: casa, item, nuvem.'],
  ['Ditongos abertos ÉI, ÉU, ÓI', 'Levam acento só quando estão na última sílaba ou em monossílabo.', 'herói, chapéu, papéis, céu, dói', 'Na penúltima sílaba perderam o acento: ideia, assembleia, jiboia, heroico. Mas “destróier” e “Méier” mantêm, por serem paroxítonas terminadas em R.'],
  ['I e U em hiato', 'Acentuam-se o I e o U tônicos quando ficam sozinhos na sílaba (ou com S) depois de outra vogal.', 'sa-í-da, sa-ú-de, pa-ís, ba-ú, ju-í-za', 'Sem acento: antes de NH (rainha), com outra letra na sílaba (ju-iz, ru-im, ca-ir) e, nas paroxítonas, depois de ditongo (feiura, baiuca). No fim da palavra o acento fica: Piauí.'],
  ['Ter e vir', 'Singular sem acento; plural com circunflexo.', 'ele tem / eles têm · ele vem / eles vêm', 'Nos derivados, o singular leva agudo e o plural, circunflexo: ele mantém / eles mantêm; convém / convêm.'],
  ['OO e EE', 'Não levam mais circunflexo.', 'voo, enjoo, leem, creem, veem, deem', 'Não confunda: “eles veem” (ver) e “eles vêm” (vir).'],
  ['Acento diferencial', 'Ficou obrigatório só em dois pares.', 'pôde (passado) / pode (presente) · pôr (verbo) / por (preposição)', 'Perderam o acento: para (verbo), pelo, polo, pera. Em “fôrma” é opcional.'],
  ['Trema', 'Deixou de existir em palavras portuguesas.', 'linguiça, frequente, tranquilo, cinquenta', 'Só permanece em nomes estrangeiros e derivados: Müller, mülleriano.']
], treinos: [{ pergunta: 'Por que “{}” leva acento?', grupos: {
  'É proparoxítona': ['médico', 'lâmpada', 'público', 'árvore', 'técnico', 'pássaro', 'código', 'exército', 'sílaba', 'número'],
  'É oxítona terminada em A, E, O, EM ou ENS': ['café', 'sofá', 'avó', 'também', 'parabéns', 'você', 'alguém', 'refém', 'cipó', 'jacaré'],
  'É paroxítona com terminação que pede acento': ['fácil', 'hífen', 'caráter', 'tórax', 'vírus', 'álbum', 'órgão', 'júri', 'bíceps', 'ímã'],
  'Tem I ou U tônico em hiato': ['saída', 'saúde', 'país', 'baú', 'egoísta', 'juíza', 'raízes', 'viúva', 'conteúdo', 'faísca'],
  'É monossílabo tônico terminado em A, E ou O': ['pá', 'pé', 'pó', 'três', 'mês', 'fé', 'gás', 'já'],
  'Tem ditongo aberto ÉI, ÉU ou ÓI na última sílaba': ['herói', 'chapéu', 'papéis', 'anéis', 'troféu', 'lençóis', 'fiéis']
} }], pares: [
  ['ideia', 'idéia', 'Ditongo aberto EI na penúltima sílaba não leva mais acento.'],
  ['assembleia', 'assembléia', 'Ditongo aberto em paroxítona perdeu o acento.'],
  ['heroico', 'heróico', 'Na penúltima sílaba, OI não leva acento. Mas “herói” leva.'],
  ['jiboia', 'jibóia', 'Paroxítona com ditongo aberto: sem acento.'],
  ['voo', 'vôo', 'OO não leva mais circunflexo.'],
  ['enjoo', 'enjôo', 'OO não leva mais circunflexo.'],
  ['leem', 'lêem', 'EE não leva mais circunflexo.'],
  ['feiura', 'feiúra', 'U tônico depois de ditongo, em paroxítona: sem acento.'],
  ['frequente', 'freqüente', 'O trema acabou nas palavras portuguesas.'],
  ['juiz', 'juíz', 'O I está com Z na mesma sílaba (ju-iz): sem acento.'],
  ['juízes', 'juizes', 'O I fica sozinho na sílaba (ju-í-zes): com acento.'],
  ['raiz', 'raíz', 'O I está com Z na mesma sílaba (ra-iz): sem acento.'],
  ['raízes', 'raizes', 'O I fica sozinho na sílaba (ra-í-zes): com acento.'],
  ['rainha', 'raínha', 'I antes de NH não leva acento.'],
  ['ruim', 'ruím', 'O I está com M na mesma sílaba (ru-im): sem acento.'],
  ['item', 'ítem', 'Paroxítona terminada em EM não leva acento.'],
  ['itens', 'ítens', 'Paroxítona terminada em ENS não leva acento.'],
  ['hifens', 'hífens', 'Paroxítona terminada em ENS: sem acento. No singular, hífen leva.'],
  ['caju', 'cajú', 'Oxítona terminada em U não leva acento.'],
  ['aqui', 'aquí', 'Oxítona terminada em I não leva acento.'],
  ['nuvem', 'núvem', 'Paroxítona terminada em EM não leva acento.'],
  ['caracteres', 'caractéres', 'Paroxítona terminada em ES. No singular, caráter leva acento.'],
  ['álcool', 'alcool', 'A sílaba forte é a antepenúltima (ál-co-ol): proparoxítona.'],
  ['papéis', 'papeis', 'Ditongo aberto ÉI na última sílaba leva acento.'],
  ['saúde', 'saude', 'U tônico sozinho na sílaba, em hiato: com acento.']
], questoes: [
  ['Complete: “Eles ___ razão e ___ amanhã.”', 'têm / vêm', ['tem / vem', 'têm / veem', 'teem / vêm'], 'No plural, ter e vir levam circunflexo. “Veem” é do verbo ver.'],
  ['Complete: “Ontem ele não ___ vir; hoje ele ___.”', 'pôde / pode', ['pode / pôde', 'pôde / pôde', 'pode / pode'], 'Pôde = passado; pode = presente.'],
  ['Qual frase está correta?', 'Ela mantém a calma, e eles mantêm o ritmo.', ['Ela mantêm a calma, e eles mantém o ritmo.', 'Ela mantem a calma, e eles mantêm o ritmo.', 'Ela mantém a calma, e eles mantém o ritmo.'], 'Derivados de ter: singular com agudo, plural com circunflexo.'],
  ['Em qual grupo todas são acentuadas pela mesma regra?', 'lâmpada, técnico, árvore', ['café, fácil, saúde', 'herói, médico, pé', 'país, também, órgão'], 'As três são proparoxítonas.'],
  ['Qual palavra perdeu o acento com o Acordo Ortográfico?', 'plateia', ['herói', 'troféu', 'anéis'], 'Só o ditongo aberto das paroxítonas perdeu o acento.'],
  ['“Preciso ___ os livros na estante.”', 'pôr', ['por', 'pôrr', 'pór'], 'O verbo pôr mantém o circunflexo para se diferenciar da preposição por.']
] },

{ id: 'ortografia', nome: 'Ortografia e palavras parecidas', regras: [
  ['Por que', 'Separado e sem acento em perguntas, ou quando equivale a “por qual motivo” ou “pelo qual”.', 'Por que você saiu? · Não sei por que ela faltou. · O caminho por que passei.', null],
  ['Por quê', 'Separado e com acento no fim da frase ou antes de pausa.', 'Você saiu por quê?', null],
  ['Porque', 'Junto e sem acento em respostas e explicações (= pois).', 'Saí porque estava cansada.', null],
  ['Porquê', 'Junto e com acento quando é substantivo (= o motivo). Costuma vir com artigo.', 'Não entendi o porquê da demora.', null],
  ['Mal ou mau', 'Mal é o contrário de bem. Mau é o contrário de bom.', 'Ele canta mal. · Ele é mau aluno.', 'Troque por bem ou bom para testar.'],
  ['Há ou a', 'Há = tempo passado ou existir. A = tempo futuro ou distância.', 'Há dois anos estudo. · A prova é daqui a dois meses.', '“Há dois anos atrás” é redundante.'],
  ['Onde ou aonde', 'Onde = lugar em que. Aonde = lugar a que, com verbo de movimento.', 'Onde você mora? · Aonde você vai?', null],
  ['Sessão, seção e cessão', 'Sessão = reunião ou tempo de um evento. Seção = divisão, setor. Cessão = ato de ceder.', 'sessão de cinema · seção de roupas · cessão de direitos', null],
  ['S ou Z nos verbos', 'Se a palavra de origem tem S, o verbo fica com -ISAR. Se não tem, usa-se -IZAR.', 'análise → analisar · pesquisa → pesquisar · real → realizar', 'Catequese → catequizar é exceção.'],
  ['-SÃO, -SSÃO e -ÇÃO', 'Verbos em -ENDER e -ERTER dão -SÃO. Verbos em -CEDER, -GREDIR e -MITIR dão -SSÃO. De -TER, costuma sair -TENÇÃO.', 'pretender → pretensão · conceder → concessão · deter → detenção', '“Exceção” é com Ç, embora “excesso” seja com SS.']
], treinos: [{ pergunta: 'Complete: “{}”', grupos: {
  'por que': ['___ você não veio?', 'Quero saber ___ ele faltou.'],
  'por quê': ['Ela saiu cedo ___?', 'Ela chorou, mas não disse ___.'],
  'porque': ['Não fui ___ choveu.', 'Estude, ___ a prova está perto.'],
  'porquê': ['Não sei o ___ da briga.', 'Explique o ___ da sua decisão.']
} }], pares: [
  ['exceção', 'excessão', 'Exceção se escreve com Ç.'], ['pretensão', 'pretenção', 'Pretender → pretensão.'],
  ['ascensão', 'ascenção', 'Ascender → ascensão.'], ['concessão', 'conceção', 'Conceder → concessão.'],
  ['paralisar', 'paralizar', 'Vem de paralisia, com S.'], ['analisar', 'analizar', 'Vem de análise, com S.'],
  ['obsessão', 'obcessão', 'Obsessão tem S e SS; já “obcecado” é com C.'], ['jeito', 'geito', 'Jeito e derivados, como ajeitar, são com J.'],
  ['enxergar', 'enchergar', 'Depois de EN, em geral se usa X.'], ['xícara', 'chícara', 'Escreve-se com X.'],
  ['privilégio', 'previlégio', 'A primeira vogal é I.'], ['empecilho', 'impecilho', 'Começa com E.'],
  ['beneficente', 'beneficiente', 'Não existe o segundo I.'], ['reivindicar', 'reinvindicar', 'Não há N na primeira sílaba.'],
  ['cabeleireiro', 'cabelereiro', 'Vem de cabeleira.'], ['meteorologia', 'metereologia', 'Vem de meteoro.']
], questoes: [
  ['Complete: “Ele joga ___ porque é um ___ perdedor.”', 'mal / mau', ['mau / mal', 'mal / mal', 'mau / mau'], 'Joga bem → mal. Bom perdedor → mau.'],
  ['Complete: “___ três meses estudo; a prova é daqui ___ dois.”', 'Há / a', ['A / há', 'Há / há', 'À / a'], 'Passado = há; futuro = a.'],
  ['Complete: “A ___ da câmara tratou da ___ do terreno.”', 'sessão / cessão', ['seção / sessão', 'cessão / seção', 'sessão / seção'], 'Sessão = reunião; cessão = ato de ceder.'],
  ['Qual frase está correta?', 'Aonde você quer chegar?', ['Aonde você mora?', 'Onde você vai hoje?', 'A cidade aonde nasci é pequena.'], 'Quem chega, chega A algum lugar: aonde.'],
  ['Complete: “Que eles ___ bem! A ___ será longa.”', 'viajem / viagem', ['viagem / viajem', 'viajem / viajem', 'viagem / viagem'], 'Viajem = verbo; viagem = substantivo.'],
  ['Complete: “Estudou muito, ___ quer estudar ___.”', 'mas / mais', ['mais / mas', 'mas / mas', 'mais / mais'], 'Mas = porém; mais = quantidade.']
] },

{ id: 'hifen', nome: 'Hífen', regras: [
  ['Letras iguais', 'Se o prefixo termina com a mesma letra que começa a palavra, usa-se hífen.', 'anti-inflamatório, micro-ondas, super-resistente', 'O prefixo CO- se junta mesmo com O: cooperar, coordenar. RE- também: reeleição.'],
  ['Letras diferentes', 'Se as letras são diferentes, junta-se sem hífen.', 'autoestima, infraestrutura, extraescolar', null],
  ['Vogal + R ou S', 'Prefixo terminado em vogal + palavra com R ou S: dobra-se a letra, sem hífen.', 'antissocial, autorretrato, ultrassom, contrarregra', null],
  ['Antes de H', 'Usa-se hífen.', 'super-homem, anti-higiênico, pré-história', 'Com DES-, IN- e CO-, o H cai: desumano, inábil, coerdeiro.'],
  ['Sempre com hífen', 'Ex- (que já foi), vice-, pré-, pró- e pós- tônicos, além, aquém, recém e sem.', 'ex-aluno, vice-diretor, pós-graduação, recém-nascido, sem-terra', null],
  ['Sub-', 'Leva hífen antes de B, H e R.', 'sub-base, sub-região', 'Nos demais casos, junta: subitem, subsolo.']
], pares: [
  ['autoestima', 'auto-estima', 'O e E são letras diferentes: junta.'], ['micro-ondas', 'microondas', 'O com O: hífen.'],
  ['anti-inflamatório', 'antiinflamatório', 'I com I: hífen.'], ['antissocial', 'anti-social', 'Vogal + S: dobra o S.'],
  ['autorretrato', 'auto-retrato', 'Vogal + R: dobra o R.'], ['infraestrutura', 'infra-estrutura', 'A e E são diferentes: junta.'],
  ['super-homem', 'superhomem', 'Antes de H: hífen.'], ['ultrassom', 'ultra-som', 'Vogal + S: dobra o S.'],
  ['sub-região', 'subregião', 'SUB antes de R: hífen.'], ['cooperar', 'co-operar', 'CO- se junta à palavra.'],
  ['reeleição', 're-eleição', 'RE- se junta à palavra.'], ['ex-aluno', 'exaluno', 'EX- com sentido de anterior: hífen.'],
  ['recém-nascido', 'recémnascido', 'RECÉM sempre pede hífen.'], ['inter-regional', 'interregional', 'R com R: hífen.']
], questoes: [
  ['Em qual opção todas estão corretas?', 'autoescola, contra-ataque, minissaia', ['auto-escola, contra-ataque, mini-saia', 'autoescola, contraataque, minissaia', 'autoescola, contra-ataque, mini-saia'], 'O/E junta; A/A usa hífen; vogal + S dobra o S.'],
  ['Qual exige hífen?', 'super + resistente', ['super + mercado', 'hiper + ativo', 'inter + estadual'], 'R com R: super-resistente. As outras se juntam.']
] },

{ id: 'fonologia', nome: 'Fonologia e divisão silábica', regras: [
  ['Letra e fonema', 'Letra é o que se escreve; fonema é o som.', 'chuva: 5 letras e 4 fonemas · táxi: 4 letras e 5 fonemas', 'O H inicial não tem som: hora tem 4 letras e 3 fonemas.'],
  ['Dígrafo', 'Duas letras com um só som.', 'CH, LH, NH, RR, SS, SC, SÇ, XC; GU e QU quando o U não soa', 'Também há dígrafos vocálicos: am, en, on (campo, tenda, onda).'],
  ['Encontro consonantal', 'Duas consoantes seguidas, e as duas são pronunciadas.', 'prato, blusa, ritmo, advogado', null],
  ['Ditongo, tritongo e hiato', 'Ditongo: dois sons vocálicos na mesma sílaba. Tritongo: três. Hiato: vogais em sílabas separadas.', 'pai · Pa-ra-guai · sa-ú-de', null],
  ['Divisão: o que separa', 'Separam-se RR, SS, SC, SÇ, XC e os hiatos.', 'car-ro, pas-so, nas-cer, ex-ce-ção, po-e-ta', null],
  ['Divisão: o que não separa', 'Não se separam ditongos, tritongos e os dígrafos CH, LH, NH, GU e QU.', 'cha-ve, fi-lho, ni-nho, guer-ra, quei-jo', null],
  ['Prosódia e ortoépia', 'Prosódia é acertar a sílaba tônica. Ortoépia é pronunciar bem os sons.', 'ruBRIca, graTUIto, reCORde · “mendigo”, e não “mendingo”', null]
], treinos: [{ pergunta: 'O que existe em “{}”?', grupos: {
  'Dígrafo': ['chave', 'milho', 'carro', 'massa', 'ninho', 'quilo', 'guerra'],
  'Encontro consonantal': ['prato', 'blusa', 'pedra', 'ritmo', 'advogado', 'cravo'],
  'Ditongo': ['pai', 'leite', 'coisa', 'mau', 'noite'],
  'Hiato': ['saída', 'poeta', 'moeda', 'ruim', 'baú'],
  'Tritongo': ['Uruguai', 'iguais', 'saguão']
} }], pares: [
  ['car-ro', 'ca-rro', 'RR se separa.'], ['nas-cer', 'na-scer', 'SC se separa.'], ['ex-ce-ção', 'e-xce-ção', 'XC se separa.'],
  ['ap-to', 'a-pto', 'Consoantes que não iniciam sílaba juntas se separam.'], ['psi-có-lo-go', 'p-si-có-lo-go', 'Consoante inicial não fica sozinha.'],
  ['sa-í-da', 'saí-da', 'Hiato se separa.'], ['quei-jo', 'que-i-jo', 'Ditongo não se separa.'], ['tran-sa-tlân-ti-co', 'trans-a-tlân-ti-co', 'O S se liga à vogal seguinte.'],
  ['bi-sa-vô', 'bis-a-vô', 'O S se liga à vogal seguinte.'], ['rubrica (tônica BRI)', 'rúbrica (tônica RU)', 'É paroxítona: ruBRIca.'],
  ['gratuito (tônica TUI)', 'gratuíto (tônica Í)', 'UI é ditongo: gra-TUI-to.'], ['recorde (tônica COR)', 'récorde (tônica RE)', 'É paroxítona: reCORde.'],
  ['mendigo', 'mendingo', 'Não há N na segunda sílaba.'], ['bandeja', 'bandeija', 'Não há I.'], ['prazeroso', 'prazeiroso', 'Vem de prazer.']
], questoes: [
  ['Quantos fonemas tem “chuva”?', '4', ['5', '3', '6'], 'CH vale um som: ch-u-v-a.'],
  ['Quantos fonemas tem “táxi”?', '5', ['4', '3', '6'], 'O X soa como KS: t-a-k-s-i.'],
  ['Em qual palavra o GU é dígrafo?', 'guitarra', ['água', 'linguiça', 'aguentar'], 'Em guitarra o U não é pronunciado.']
] },

{ id: 'classes', nome: 'Classes de palavras', regras: [
  ['Substantivo', 'Dá nome a seres, coisas e ideias.', 'casa, Brasil, coragem', 'Qualquer palavra pode virar substantivo com artigo: “o não”, “o amanhecer”.'],
  ['Adjetivo', 'Caracteriza o substantivo e varia com ele.', 'prova difícil, provas difíceis', null],
  ['Advérbio', 'Modifica verbo, adjetivo ou outro advérbio e não varia.', 'Ela corre rápido. · muito bonita', '“Muito” é advérbio em “muito cansadas” e pronome em “muitas pessoas”.'],
  ['Artigo e numeral', 'Artigo define ou generaliza (o, um). Numeral indica quantidade ou ordem.', 'Um aluno saiu. · Só um aluno acertou.', 'Se “um” quer dizer quantidade, é numeral.'],
  ['Pronome', 'Substitui ou acompanha o substantivo.', 'eu, me, seu, este, que, alguém', 'O QUE é pronome relativo quando pode ser trocado por “o qual”.'],
  ['Preposição', 'Liga duas palavras.', 'a, de, em, por, para, com, sem, sob', null],
  ['Conjunção', 'Liga orações ou termos semelhantes.', 'e, mas, porque, se, embora', 'O QUE é conjunção integrante quando a oração inteira vale “isso”: Quero que venha.'],
  ['O A em três papéis', 'Artigo: a menina. Pronome: eu a vi. Preposição: fui a pé.', 'Dei a ela a carta e a deixei só.', 'Artigo acompanha substantivo; pronome substitui; preposição liga.']
], treinos: [{ pergunta: 'Qual é a classe da palavra em maiúsculas? “{}”', grupos: {
  'Substantivo': ['O AMANHECER foi lindo.', 'Recebi um NÃO como resposta.', 'A CORAGEM dela impressiona.'],
  'Adjetivo': ['A prova foi DIFÍCIL.', 'Comprei um carro RÁPIDO.'],
  'Advérbio': ['Elas estão MUITO cansadas.', 'O atleta corre RÁPIDO.', 'Chegamos CEDO.'],
  'Pronome': ['MUITAS pessoas vieram.', 'O livro QUE li é bom.', 'Eu A vi ontem.'],
  'Preposição': ['Fui A pé.', 'Saiu SEM avisar.'],
  'Conjunção': ['Quero QUE você venha.', 'Estudou, MAS não passou.']
} }], questoes: [
  ['Em “Só um candidato acertou tudo”, a palavra “um” é:', 'numeral', ['artigo indefinido', 'pronome indefinido', 'advérbio'], 'O “só” mostra que se trata de quantidade.'],
  ['Em qual frase “bastante” deve variar?', 'Há ___ motivos para comemorar.', ['Elas estão ___ felizes.', 'Eles estudaram ___.', 'As ruas são ___ largas.'], 'Junto de substantivo, varia: bastantes motivos. Como advérbio, não varia.']
] },

{ id: 'formacao', nome: 'Formação das palavras', regras: [
  ['Radical e afixos', 'Radical guarda o sentido básico. Prefixo vem antes; sufixo vem depois.', 'in + feliz + mente', null],
  ['Derivação prefixal e sufixal', 'Acrescenta prefixo ou sufixo.', 'refazer · lealdade', null],
  ['Parassintética', 'Prefixo e sufixo entram juntos: tirando um deles, a palavra não existe.', 'entardecer, anoitecer, empobrecer', 'Em “infelizmente”, existem “infeliz” e “felizmente”: é prefixal e sufixal, não parassintética.'],
  ['Regressiva', 'A palavra perde o final; em geral, um verbo vira substantivo de ação.', 'atacar → ataque · vender → venda', null],
  ['Imprópria', 'Muda a classe sem mudar a forma.', 'jantar (verbo) → o jantar', null],
  ['Composição', 'Une radicais. Justaposição: não perde som. Aglutinação: perde.', 'passatempo, guarda-chuva · planalto, aguardente', null]
], treinos: [{ pergunta: 'Como se formou “{}”?', grupos: {
  'Derivação parassintética': ['entardecer', 'anoitecer', 'empobrecer', 'amanhecer'],
  'Derivação regressiva': ['o ataque', 'a venda', 'a pesca'],
  'Composição por justaposição': ['passatempo', 'girassol', 'guarda-chuva'],
  'Composição por aglutinação': ['planalto', 'aguardente', 'embora'],
  'Derivação prefixal': ['refazer', 'desleal', 'infeliz'],
  'Derivação sufixal': ['lealdade', 'felizmente', 'livraria']
} }], questoes: [
  ['“Infelizmente” é formada por derivação:', 'prefixal e sufixal', ['parassintética', 'regressiva', 'imprópria'], 'Existem “infeliz” e “felizmente”; os afixos não precisaram entrar juntos.'],
  ['Em “O jantar está pronto”, houve derivação:', 'imprópria', ['regressiva', 'sufixal', 'prefixal'], 'O verbo virou substantivo sem mudar de forma.']
] },

{ id: 'termos', nome: 'Termos da oração', regras: [
  ['Sujeito', 'Termo com o qual o verbo concorda. Pergunte “quem?” ou “o que?” ao verbo.', 'Chegaram os livros. (os livros)', 'O sujeito pode vir depois do verbo. Não começa com preposição.'],
  ['Tipos de sujeito', 'Simples (um núcleo), composto (dois ou mais), oculto (dá para saber pelo verbo), indeterminado e oração sem sujeito.', 'Falaram mal de você. (indeterminado) · Choveu. (sem sujeito)', 'HAVER no sentido de existir e FAZER indicando tempo não têm sujeito: Há vagas; Faz dois anos.'],
  ['Objeto direto e indireto', 'Direto: sem preposição exigida pelo verbo. Indireto: com preposição exigida.', 'Comprei pão. · Gosto de pão.', 'Os pronomes O e A são objeto direto; LHE é, em geral, objeto indireto.'],
  ['Predicativo', 'Qualidade ou estado ligado ao sujeito ou ao objeto.', 'Ela está feliz. · Achei a prova fácil.', null],
  ['Adjunto adnominal e complemento nominal', 'O complemento nominal recebe a ação do nome; o adjunto a pratica ou indica posse.', 'amor à mãe (complemento) · amor de mãe (adjunto)', 'Ligado a adjetivo ou advérbio, com preposição, é sempre complemento nominal: útil a todos.'],
  ['Adjunto adverbial', 'Indica circunstância: tempo, lugar, modo, causa.', 'Estudei ontem em casa.', null],
  ['Aposto e vocativo', 'Aposto explica um termo. Vocativo chama alguém e fica isolado por vírgula.', 'Ana, minha irmã, passou. · Ana, venha cá.', null]
], treinos: [{ pergunta: 'Qual é a função do trecho em maiúsculas? “{}”', grupos: {
  'Sujeito': ['Chegaram OS LIVROS.', 'Faltam DOIS DIAS para a prova.', 'Existem MUITAS VAGAS.'],
  'Objeto direto': ['Há MUITAS VAGAS.', 'Comprei UM CADERNO.', 'Eu A encontrei na rua.'],
  'Objeto indireto': ['Gosto DE CAFÉ.', 'Obedeça ÀS REGRAS.'],
  'Predicativo do sujeito': ['A prova parecia FÁCIL.', 'Eles estão CANSADOS.'],
  'Adjunto adverbial': ['Estudei ONTEM.', 'Moro NO CENTRO.'],
  'Aposto': ['Brasília, CAPITAL DO PAÍS, é planejada.'],
  'Vocativo': ['MARIA, feche a porta.']
} }], questoes: [
  ['Qual oração NÃO tem sujeito?', 'Havia muitas pessoas na fila.', ['Existiam muitas pessoas na fila.', 'Chegaram muitas pessoas.', 'Falaram de você.'], 'Haver com sentido de existir é impessoal. “Falaram” tem sujeito indeterminado.'],
  ['Em “Tenho confiança em você”, “em você” é:', 'complemento nominal', ['objeto indireto', 'adjunto adnominal', 'adjunto adverbial'], 'Completa o nome “confiança”, não o verbo.'],
  ['Em “Precisa-se de vendedores”, o sujeito é:', 'indeterminado', ['vendedores', 'oculto', 'inexistente'], 'Verbo com preposição + SE: índice de indeterminação do sujeito.']
] },

{ id: 'periodo', nome: 'Período composto', regras: [
  ['Coordenadas', 'Orações independentes. Tipos: aditiva (e), adversativa (mas), alternativa (ou), conclusiva (logo) e explicativa (pois).', 'Estudou, logo passou.', 'POIS antes do verbo explica; depois do verbo conclui: “Estudou; passou, pois”.'],
  ['Subordinadas substantivas', 'Podem ser trocadas por “isso”.', 'Quero que você passe. = Quero isso.', null],
  ['Subordinadas adjetivas', 'Começam com pronome relativo e caracterizam um nome.', 'O aluno que estuda passa.', 'Sem vírgula: restritiva (só alguns). Com vírgulas: explicativa (todos).'],
  ['Subordinadas adverbiais', 'Causa (porque, já que), condição (se, caso), concessão (embora, ainda que), tempo (quando), finalidade (para que), conformidade (conforme), comparação (como), consequência (tão... que), proporção (à medida que).', 'Embora chovesse, saiu.', 'Concessão: o fato atrapalha, mas não impede.'],
  ['O COMO e o SE', 'Como: causa no início (“Como choveu...”), comparação ou conformidade. Se: condição ou integrante (“Não sei se vou”).', 'Como estava doente, faltou. (causa)', null]
], treinos: [{ pergunta: 'Que ideia a parte em maiúsculas indica? “{}”', grupos: {
  'Causa': ['COMO ESTAVA DOENTE, faltou.', 'Faltou PORQUE ESTAVA DOENTE.', 'JÁ QUE CHOVEU, ficamos em casa.'],
  'Condição': ['SE ESTUDAR, passará.', 'Irei, CASO POSSA.', 'Empresto, DESDE QUE DEVOLVA.'],
  'Concessão': ['EMBORA CHOVESSE, saiu.', 'AINDA QUE TENTE, não consegue.', 'POR MAIS QUE ESTUDE, sente medo.'],
  'Consequência': ['Estudou tanto QUE PASSOU.', 'Falou tão alto QUE FICOU ROUCO.'],
  'Finalidade': ['Estudo PARA QUE EU PASSE.', 'Falou baixo A FIM DE QUE NINGUÉM OUVISSE.'],
  'Proporção': ['À MEDIDA QUE ESTUDA, melhora.', 'QUANTO MAIS LÊ, mais aprende.']
} }], questoes: [
  ['“Os candidatos, que estudaram, passaram.” As vírgulas indicam que:', 'todos os candidatos estudaram', ['só alguns estudaram', 'ninguém passou', 'os que não estudaram passaram'], 'Com vírgulas, a oração é explicativa: vale para todos.'],
  ['“Não sei se ele virá.” O SE é:', 'conjunção integrante', ['conjunção condicional', 'pronome reflexivo', 'partícula apassivadora'], 'A oração pode ser trocada por “isso”.'],
  ['Qual conectivo mantém o sentido de “Estudou, mas não passou”?', 'todavia', ['portanto', 'porquanto', 'logo'], 'Mas e todavia indicam oposição.'],
  ['Em “Espero que você vença”, a oração “que você vença” é subordinada substantiva:', 'objetiva direta', ['subjetiva', 'predicativa', 'completiva nominal'], 'Espero isso: completa o verbo sem preposição.']
] },

{ id: 'concordancia', nome: 'Concordância', regras: [
  ['Regra geral', 'O verbo concorda com o núcleo do sujeito.', 'A lista de nomes foi publicada.', 'Não se deixe levar pela palavra mais próxima.'],
  ['Haver e fazer', 'HAVER (existir) e FAZER (tempo) ficam no singular.', 'Houve problemas. · Faz dois anos.', 'O auxiliar também fica no singular: Deve haver vagas. EXISTIR varia: Existem vagas.'],
  ['Verbo + SE', 'Sem preposição, o verbo concorda: Vendem-se casas. Com preposição, fica no singular: Precisa-se de vendedores.', 'Alugam-se salas. · Trata-se de casos raros.', null],
  ['A maioria de...', 'Expressão partitiva + plural aceita singular ou plural.', 'A maioria dos alunos passou / passaram.', null],
  ['Mais de um', 'O verbo fica no singular.', 'Mais de um aluno faltou.', 'Vai para o plural se houver reciprocidade: Mais de um deputado se agrediram.'],
  ['QUE e QUEM', 'Com QUE, o verbo concorda com o termo anterior. Com QUEM, fica na 3ª pessoa (ou concorda).', 'Fui eu que fiz. · Fui eu quem fez.', null],
  ['Anexo, obrigado, mesmo, incluso', 'Concordam com o nome.', 'Seguem anexas as cartas. · Ela disse obrigada.', '“Em anexo” não varia.'],
  ['Meio, bastante, menos', 'Meio (um pouco) não varia; meio (metade) varia. MENOS nunca varia.', 'Ela está meio cansada. · meia laranja · menos pessoas', null],
  ['É proibido, é necessário', 'Só variam se houver artigo ou outro determinante.', 'É proibido entrada. · É proibida a entrada.', null]
], pares: [
  ['Houve muitos problemas.', 'Houveram muitos problemas.', 'Haver com sentido de existir é impessoal.'],
  ['Faz cinco anos que moro aqui.', 'Fazem cinco anos que moro aqui.', 'Fazer indicando tempo fica no singular.'],
  ['Vendem-se casas.', 'Vende-se casas.', 'Casas são vendidas: o verbo concorda.'],
  ['Precisa-se de vendedores.', 'Precisam-se de vendedores.', 'Com preposição, o verbo fica no singular.'],
  ['Deve haver vagas.', 'Devem haver vagas.', 'O auxiliar de haver impessoal fica no singular.'],
  ['Existem muitas vagas.', 'Existe muitas vagas.', 'Existir tem sujeito e varia.'],
  ['Seguem anexas as cartas.', 'Seguem anexo as cartas.', 'Anexo concorda com cartas.'],
  ['Ela está meio cansada.', 'Ela está meia cansada.', 'Meio = um pouco: não varia.'],
  ['Havia menos pessoas.', 'Havia menas pessoas.', 'Menos nunca varia.'],
  ['É proibida a entrada.', 'É proibido a entrada.', 'Com artigo, há concordância.'],
  ['É meio-dia e meia.', 'É meio-dia e meio.', 'Meia concorda com hora.'],
  ['Mais de um aluno faltou.', 'Mais de um aluno faltaram.', 'Com “mais de um”, singular.']
], questoes: [
  ['Qual frase está correta?', 'A relação dos documentos foi entregue.', ['A relação dos documentos foram entregues.', 'Fazem dias que não chove.', 'Haviam dúvidas sobre o edital.'], 'O núcleo é “relação”, no singular.'],
  ['Complete: “___ dois meses para a prova e ainda ___ muitas dúvidas.”', 'Faltam / há', ['Falta / há', 'Faltam / hão', 'Falta / existem'], 'Dois meses faltam; haver (existir) fica no singular.']
] },

{ id: 'regencia', nome: 'Regência', regras: [
  ['Assistir', 'Ver: pede A. Ajudar: sem preposição (mais comum).', 'Assisti ao filme. · O médico assistiu o doente.', null],
  ['Aspirar e visar', 'Desejar: pedem A. Aspirar o ar e visar um documento: sem preposição.', 'Aspiro ao cargo. · Aspirou a poeira.', null],
  ['Obedecer e desobedecer', 'Pedem A.', 'Obedeça às normas.', null],
  ['Preferir', 'Prefere-se uma coisa A outra.', 'Prefiro café a chá.', 'Sem “mais” e sem “do que”.'],
  ['Chegar e ir', 'Pedem A, e não EM, na norma-padrão.', 'Cheguei ao trabalho. · Fui à escola.', null],
  ['Implicar', 'No sentido de acarretar, sem preposição.', 'O erro implica eliminação.', null],
  ['Esquecer e lembrar', 'Sem pronome, sem DE. Com pronome, com DE.', 'Esqueci o livro. · Esqueci-me do livro.', null],
  ['Pagar e perdoar', 'Coisa: sem preposição. Pessoa: com A.', 'Paguei a conta ao vendedor.', null],
  ['Preposição antes do relativo', 'A preposição que o verbo pede vai antes de QUE ou QUAL.', 'O cargo a que aspiro. · O livro de que gosto.', null]
], pares: [
  ['Assisti ao jogo.', 'Assisti o jogo.', 'Assistir no sentido de ver pede A.'],
  ['Prefiro café a chá.', 'Prefiro mais café do que chá.', 'Prefere-se uma coisa A outra.'],
  ['Obedeça ao regulamento.', 'Obedeça o regulamento.', 'Obedecer pede A.'],
  ['Cheguei ao trabalho.', 'Cheguei no trabalho.', 'Chegar pede A na norma-padrão.'],
  ['O atraso implica multa.', 'O atraso implica em multa.', 'Implicar = acarretar: sem preposição.'],
  ['Esqueci-me do nome.', 'Esqueci do nome.', 'Com DE, precisa do pronome.'],
  ['O filme de que gosto.', 'O filme que gosto.', 'Quem gosta, gosta DE.'],
  ['Aspiro ao cargo público.', 'Aspiro o cargo público.', 'Aspirar = desejar pede A.'],
  ['Paguei ao médico.', 'Paguei o médico.', 'Pagar a uma pessoa pede A.'],
  ['Sou favorável à proposta.', 'Sou favorável com a proposta.', 'Favorável pede A.']
], questoes: [
  ['Complete: “A vaga ___ aspiro exige esforço.”', 'a que', ['que', 'de que', 'em que'], 'Quem aspira (deseja), aspira A.'],
  ['Em qual frase “assistir” significa ver?', 'Assistimos à aula.', ['O médico assistiu o ferido.', 'Assiste ao réu o direito de defesa.', 'A enfermeira assiste os idosos.'], 'Com sentido de ver, pede a preposição A.']
] },

{ id: 'crase', nome: 'Crase', regras: [
  ['O que é', 'Fusão da preposição A com o artigo A (ou com aquele, aquela, aquilo).', 'Vou a + a praia = Vou à praia. · Refiro-me àquele livro.', null],
  ['Teste do masculino', 'Troque a palavra feminina por uma masculina. Se virar AO, há crase.', 'Fui à feira → Fui ao mercado.', null],
  ['Teste do lugar', 'Se volto DA, crase há. Se volto DE, crase pra quê?', 'Vou à Bahia (volto da Bahia). · Vou a Brasília (volto de Brasília).', 'Se o lugar tiver característica, há crase: Vou à Brasília dos anos 60.'],
  ['Sempre com crase', 'Horas exatas e locuções femininas.', 'às 8 horas, à noite, às pressas, à medida que, às vezes', null],
  ['Nunca com crase', 'Antes de masculino, verbo, pronome pessoal, UMA, palavras repetidas e A no singular + palavra no plural.', 'a pé, a partir de, a ela, a uma amiga, cara a cara, a pessoas', 'Também não se usa antes de Vossa Senhoria. “Senhora” e “senhorita” aceitam.'],
  ['Crase opcional', 'Antes de nome de mulher, de pronome possessivo feminino no singular e depois de ATÉ.', 'Dei o livro à/a Ana. · Fui até à/a porta. · Refiro-me à/a sua irmã.', null],
  ['Casa, terra e distância', 'Sem característica, não há crase. Com característica, há.', 'Voltei a casa. · Voltei à casa dos meus pais. · à distância de 10 metros', null]
], treinos: [{ pergunta: 'Complete: “{}”', grupos: {
  'à': ['Fui ___ farmácia.', 'Obedeça ___ lei.', 'Cheguei ___ noite.', 'Vou ___ Bahia.', 'Voltei ___ casa dos meus pais.', '___ medida que estudo, melhoro.'],
  'a': ['Andei ___ pé.', 'Começou ___ chover.', 'Vou ___ Brasília.', 'Refiro-me ___ ela.', 'Ficaram cara ___ cara.', 'Entreguei ___ Vossa Senhoria o ofício.', 'Contei ___ uma amiga.', 'O prazo vale ___ partir de hoje.'],
  'às': ['Saíram ___ pressas.', 'A aula começa ___ 8 horas.', '___ vezes, chove.']
} }], questoes: [
  ['Em qual frase a crase é opcional?', 'Entreguei o livro à minha irmã.', ['Entreguei o livro à diretora.', 'Cheguei às 10 horas.', 'Saiu à francesa.'], 'Antes de possessivo feminino singular, o artigo é opcional.'],
  ['Qual frase está correta?', 'Refiro-me àquela situação.', ['Refiro-me à esta situação.', 'Refiro-me à situações graves.', 'Refiro-me à você.'], 'A + aquela = àquela. Não há crase antes de “esta”, de “você” nem de A singular + plural.'],
  ['Complete: “De segunda ___ sexta, das 8h ___ 12h.”', 'a / às', ['à / às', 'a / as', 'à / as'], '“De... a” não tem artigo; “das... às” tem.']
] },

{ id: 'pontuacao', nome: 'Pontuação', regras: [
  ['Vírgula proibida', 'Não se separa sujeito do verbo nem verbo do complemento.', 'Os alunos do curso fizeram a prova.', 'Mesmo que o sujeito seja longo.'],
  ['Termo deslocado', 'Adjunto adverbial longo no início ou no meio pede vírgula.', 'Durante a prova inteira, ficou calma.', 'Se for curto, a vírgula é opcional: Hoje(,) estudei.'],
  ['Isolar e listar', 'Usa-se vírgula em aposto, vocativo, expressões explicativas e enumerações.', 'Ana, venha. · isto é, ou seja · pão, leite e café', null],
  ['Vírgula antes de E', 'Em geral não se usa. Pode ser usada se os sujeitos forem diferentes ou o E for repetido.', 'Ela saiu, e ele ficou.', null],
  ['Antes de conjunção', 'Usa-se antes de mas, porém, logo, portanto e pois.', 'Estudou, mas não passou.', null],
  ['Ponto e vírgula', 'Pausa maior que a vírgula. Separa itens e orações que já têm vírgula.', 'Uns estudam; outros, não.', null],
  ['Dois-pontos', 'Anuncia fala, lista ou explicação.', 'Só quero uma coisa: passar.', null],
  ['Aspas, parênteses e travessão', 'Aspas: citação, ironia, gíria. Travessão duplo e parênteses: isolam comentário.', 'O edital — finalmente — saiu.', 'Vírgulas, travessões e parênteses podem, muitas vezes, se substituir no aposto.']
], pares: [
  ['Os candidatos aprovados serão chamados.', 'Os candidatos aprovados, serão chamados.', 'Não se separa sujeito do verbo.'],
  ['Maria, traga o livro.', 'Maria traga, o livro.', 'O vocativo fica isolado por vírgula.'],
  ['Estudei muito, mas errei.', 'Estudei muito mas, errei.', 'A vírgula vem antes do “mas”.'],
  ['O diretor informou que haverá aula.', 'O diretor informou, que haverá aula.', 'Não se separa o verbo do complemento.'],
  ['Paulo, meu primo, chegou.', 'Paulo, meu primo chegou.', 'O aposto precisa de vírgula dos dois lados.']
], questoes: [
  ['Em “Brasília, capital do Brasil, é linda”, as vírgulas isolam:', 'aposto', ['vocativo', 'sujeito', 'adjunto adverbial'], 'O trecho explica o que é Brasília.'],
  ['Em “Uns preferem azul; outros, verde”, a vírgula marca:', 'a omissão do verbo', ['um vocativo', 'uma enumeração', 'um aposto'], 'Outros (preferem) verde: o verbo foi omitido.'],
  ['Em qual frase a vírgula muda o sentido para “todos”?', 'Os alunos, que são dedicados, passaram.', ['Os alunos que são dedicados passaram.', 'Passaram os alunos que são dedicados.', 'Só passaram os alunos que são dedicados.'], 'Entre vírgulas, a oração é explicativa: todos são dedicados.']
] },

{ id: 'semantica', nome: 'Significado das palavras', regras: [
  ['Sinônimo e antônimo', 'Sinônimo tem sentido parecido; antônimo, contrário.', 'rápido / veloz · rápido / lento', 'Sinônimo perfeito é raro: teste a troca dentro da frase.'],
  ['Homônimos', 'Mesmo som ou mesma escrita, sentidos diferentes.', 'acender (luz) / ascender (subir) · concerto (música) / conserto (reparo)', null],
  ['Parônimos', 'Parecidos na escrita e no som.', 'comprimento (tamanho) / cumprimento (saudação) · tráfego (trânsito) / tráfico (comércio ilegal)', null],
  ['Polissemia', 'Uma palavra com vários sentidos ligados entre si.', 'banco da praça / banco (instituição)', 'Só o contexto define o sentido.'],
  ['Denotação e conotação', 'Denotação: sentido real. Conotação: sentido figurado.', 'coração (órgão) · coração de pedra', null],
  ['Aumentativo e diminutivo', 'Podem indicar tamanho, carinho ou desprezo.', 'casinha, mãezinha, livreco, mulherão', 'Nem todo -ÃO é aumentativo: cartão, portão.'],
  ['Masculino e feminino', 'O gênero pode mudar o sentido.', 'o capital (dinheiro) / a capital (cidade) · o cabeça (líder) / a cabeça', 'São masculinos: o dó, o champanha, o grama (peso). São femininos: a alface, a cal.']
], pares: [
  ['o conserto do carro', 'o concerto do carro', 'Conserto = reparo; concerto = música.'],
  ['O tráfego na avenida está lento.', 'O tráfico na avenida está lento.', 'Tráfego = trânsito; tráfico = comércio ilegal.'],
  ['o comprimento da rua', 'o cumprimento da rua', 'Comprimento = tamanho.'],
  ['Fez a descrição do suspeito à polícia.', 'Fez a discrição do suspeito à polícia.', 'Descrição = ato de descrever; discrição = ser discreto.'],
  ['duzentos gramas de queijo', 'duzentas gramas de queijo', 'Grama (peso) é masculino.'],
  ['Senti muito dó.', 'Senti muita dó.', 'Dó é masculino.']
], questoes: [
  ['Qual frase usa linguagem figurada?', 'A prova foi um banho de água fria.', ['A água do banho estava fria.', 'A prova durou quatro horas.', 'O fiscal entregou a prova.'], 'Banho de água fria = decepção.'],
  ['Qual é o antônimo de “prolixo”?', 'conciso', ['extenso', 'confuso', 'detalhado'], 'Prolixo = que fala ou escreve demais.'],
  ['Complete: “O balão vai ___; ___ a luz para ver.”', 'ascender / acenda', ['acender / ascenda', 'ascender / ascenda', 'acender / acenda'], 'Ascender = subir; acender = pôr fogo ou luz.'],
  ['Em “livreco”, o diminutivo indica:', 'desprezo', ['carinho', 'tamanho exato', 'admiração'], 'Livreco = livro sem valor.']
] },

{ id: 'interpretacao', nome: 'Interpretação de texto', regras: [
  ['Compreender ou interpretar', 'Compreensão: está escrito. Interpretação: conclui-se a partir do texto.', '“Segundo o texto” · “Infere-se do texto”', 'Nos dois casos, a resposta precisa ter apoio no texto, não na sua opinião.'],
  ['Erros das alternativas', 'Extrapolar (dizer mais), reduzir (falar só de uma parte), contradizer e trocar causa por consequência.', 'O texto diz “alguns”; a alternativa diz “todos”.', 'Desconfie de sempre, nunca, todos, somente e apenas.'],
  ['Tema e ideia principal', 'Tema é o assunto. Ideia principal é o que o autor diz sobre ele.', 'Tema: leitura. Ideia: ler amplia o vocabulário.', null],
  ['Tipos de texto', 'Narração (conta), descrição (retrata), dissertação (explica ou defende ideia) e injunção (instrui).', 'conto · retrato · artigo · receita', null],
  ['Coesão', 'Palavras que retomam ou ligam partes do texto.', 'Ana chegou. Ela trouxe o livro.', 'Anáfora retoma o que já foi dito; catáfora anuncia o que virá.'],
  ['Pressuposto e subentendido', 'Pressuposto vem marcado por uma palavra. Subentendido depende do contexto.', '“Parou de fumar” pressupõe que fumava.', null]
], questoes: [
  ['“João parou de trabalhar aos domingos.” Conclui-se que João:', 'trabalhava aos domingos', ['está desempregado', 'nunca trabalhou aos domingos', 'trabalha aos sábados'], '“Parou de” pressupõe que antes fazia.'],
  ['“Alguns servidores aderiram.” Qual alternativa extrapola?', 'Todos os servidores aderiram.', ['Houve adesão de servidores.', 'Parte dos servidores aderiu.', 'Nem um único servidor é citado pelo nome.'], '“Alguns” não autoriza dizer “todos”.'],
  ['“Até o professor errou a questão.” A palavra “até” sugere que:', 'não se esperava que o professor errasse', ['só o professor errou', 'o professor sempre erra', 'a questão era fácil'], '“Até” marca algo inesperado e inclui outras pessoas.'],
  ['Uma bula ou receita é exemplo de texto:', 'injunctivo', ['narrativo', 'descritivo', 'argumentativo'], 'Ele orienta o leitor a fazer algo.'],
  ['“Só quero isto: descanso.” O pronome “isto”:', 'anuncia o que virá (catáfora)', ['retoma o que foi dito (anáfora)', 'não se refere a nada', 'indica posse'], 'O referente, descanso, aparece depois.']
] }
] };

ESTUDO.adm = { nome: 'Administração e Leis', topicos: [
{ id: 'principios', nome: 'Princípios da Administração', regras: [
  ['LIMPE', 'Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência: estão escritos no art. 37 da CF.', 'São os princípios expressos.', 'A eficiência entrou depois, com a Emenda 19/1998.'],
  ['Princípios implícitos', 'Não estão no caput do art. 37, mas também valem.', 'supremacia do interesse público, autotutela, razoabilidade', 'Na Lei 9.784, razoabilidade, proporcionalidade e motivação estão expressas.'],
  ['Autotutela', 'A Administração revê os próprios atos: anula os ilegais e revoga os inconvenientes.', 'Não precisa pedir ao Judiciário.', 'O Judiciário não revoga ato de outro Poder por conveniência; só anula por ilegalidade.']
], treinos: [{ pergunta: 'Qual princípio aparece aqui? “{}”', grupos: {
  'Legalidade': ['O agente só faz o que a lei autoriza.'],
  'Impessoalidade': ['O prefeito não pode pôr o próprio nome na propaganda oficial.', 'A nomeação segue a ordem de classificação, sem favorecer amigos.'],
  'Moralidade': ['Além de legal, o ato precisa ser honesto e ético.'],
  'Publicidade': ['Os gastos do órgão são divulgados em portal na internet.'],
  'Eficiência': ['O órgão reduziu o tempo e o custo do atendimento, com mais qualidade.'],
  'Autotutela': ['O órgão anulou o próprio ato ao notar uma ilegalidade.']
} }], questoes: [
  ['Qual princípio foi incluído no caput do art. 37 pela Emenda 19/1998?', 'eficiência', ['moralidade', 'publicidade', 'impessoalidade'], 'Os outros quatro já estavam no texto original.'],
  ['Qual destes NÃO está expresso no caput do art. 37 da CF?', 'razoabilidade', ['legalidade', 'moralidade', 'eficiência'], 'A razoabilidade está implícita na CF e expressa na Lei 9.784.']
] },
{ id: 'organizacao', nome: 'Organização da Administração', regras: [
  ['Estado, Governo e Administração', 'Estado: povo, território e governo soberano. Governo: direção política. Administração: executa.', null, null],
  ['Direta', 'União, Estados, DF e Municípios, com seus órgãos.', 'ministérios, secretarias', 'Órgão não tem personalidade jurídica.'],
  ['Indireta', 'Autarquias, fundações públicas, empresas públicas e sociedades de economia mista.', 'INSS, Institutos Federais, Caixa, Banco do Brasil', 'Há vinculação ao ente, não hierarquia.'],
  ['Criação', 'Autarquia é criada por lei específica. As demais têm a criação autorizada por lei.', null, 'Se a fundação for de direito público, segue o modelo da autarquia.'],
  ['Desconcentrar e descentralizar', 'Desconcentrar cria órgãos na mesma pessoa. Descentralizar passa a atividade a outra pessoa.', 'novo ministério · nova autarquia', 'CO = órgãos; CE = entidades.']
], treinos: [{ pergunta: 'O que descreve “{}”?', grupos: {
  'Autarquia': ['direito público, criada por lei, atividade típica do Estado', 'natureza jurídica de um Instituto Federal'],
  'Empresa pública': ['direito privado, capital totalmente público, qualquer forma societária'],
  'Sociedade de economia mista': ['direito privado, sempre S/A, com controle do poder público'],
  'Órgão público': ['unidade sem personalidade jurídica própria', 'um ministério']
} }], questoes: [
  ['A criação de uma secretaria dentro do Município é exemplo de:', 'desconcentração', ['descentralização', 'delegação a particular', 'privatização'], 'Cria-se um órgão na mesma pessoa jurídica.'],
  ['Entre a União e uma autarquia federal existe:', 'vinculação, sem hierarquia', ['subordinação hierárquica', 'total ausência de controle', 'poder disciplinar comum'], 'Há controle finalístico, também chamado de tutela ou supervisão.']
] },
{ id: 'poderes', nome: 'Poderes administrativos', regras: [
  ['Hierárquico', 'Dar ordens, fiscalizar, rever, delegar e avocar.', null, 'Só existe dentro da mesma pessoa jurídica.'],
  ['Disciplinar', 'Punir servidores e particulares com vínculo especial.', 'servidor, empresa contratada', null],
  ['Regulamentar', 'Detalhar a lei por decreto.', null, 'Não pode contrariar a lei.'],
  ['De polícia', 'Limitar direitos em favor da coletividade.', 'multa de trânsito, alvará, interdição', 'Atributos: discricionariedade, autoexecutoriedade e coercibilidade.'],
  ['Abuso de poder', 'Excesso: vai além da competência. Desvio: age com outra finalidade.', 'remover servidor por vingança = desvio de finalidade', null]
], treinos: [{ pergunta: 'Qual poder foi usado? “{}”', grupos: {
  'Hierárquico': ['O chefe distribuiu tarefas à equipe.', 'O superior avocou a competência do subordinado.'],
  'Disciplinar': ['O servidor foi suspenso após processo.', 'A empresa contratada foi multada por descumprir o contrato.'],
  'Regulamentar': ['O presidente editou decreto detalhando a lei.'],
  'De polícia': ['A vigilância sanitária interditou o bar.', 'O motorista foi multado por avançar o sinal.']
} }], questoes: [
  ['Remover servidor apenas para puni-lo por inimizade é:', 'desvio de finalidade', ['excesso de poder', 'exercício regular do poder disciplinar', 'poder de polícia'], 'A autoridade tem competência, mas usou o ato para outro fim.'],
  ['Agir fora dos limites da própria competência é:', 'excesso de poder', ['desvio de finalidade', 'poder vinculado', 'autotutela'], 'Excesso = passou do limite da competência.']
] },
{ id: 'atos', nome: 'Atos administrativos', regras: [
  ['Requisitos: CO-FI-FO-MO-OB', 'Competência, Finalidade, Forma, Motivo e Objeto.', null, 'Motivo é o fato que justifica; motivação é a explicação por escrito.'],
  ['O que pode ser discricionário', 'Só o motivo e o objeto (o mérito).', null, 'Competência, finalidade e forma são, em regra, vinculadas.'],
  ['Atributos: PATI', 'Presunção de legitimidade, Autoexecutoriedade, Tipicidade e Imperatividade.', null, 'A presunção está em todos os atos; a autoexecutoriedade, não.'],
  ['Anular, revogar, convalidar', 'Anular: ato ilegal (ex tunc). Revogar: ato válido inconveniente (ex nunc). Convalidar: corrigir defeito sanável.', null, 'Em geral, é sanável o vício de competência não exclusiva e o de forma não essencial.'],
  ['Prazo para anular', '5 anos para atos com efeito favorável ao destinatário, salvo má-fé (Lei 9.784).', null, null]
], questoes: [
  ['São elementos que podem ser discricionários:', 'motivo e objeto', ['competência e forma', 'finalidade e motivo', 'forma e objeto'], 'Eles formam o mérito administrativo.'],
  ['A revogação de um ato administrativo:', 'produz efeitos dali em diante', ['atinge ato ilegal', 'retroage à origem do ato', 'é feita pelo Judiciário sobre atos do Executivo'], 'Atinge ato válido e tem efeito ex nunc.'],
  ['O fato que justifica a prática do ato é o:', 'motivo', ['objeto', 'finalidade', 'motivação'], 'Motivação é a exposição escrita dos motivos.'],
  ['Impor obrigação ao particular mesmo sem a concordância dele é:', 'imperatividade', ['tipicidade', 'autoexecutoriedade', 'presunção de legitimidade'], 'Imperatividade = impõe.'],
  ['Qual atributo está presente em todos os atos administrativos?', 'presunção de legitimidade', ['imperatividade', 'autoexecutoriedade', 'coercibilidade'], 'Os outros dependem do tipo de ato.']
] },
{ id: 'controle', nome: 'Controle e responsabilidade do Estado', regras: [
  ['Controle interno e externo', 'Interno: feito pelo próprio Poder. Externo: pelo Legislativo, com auxílio do Tribunal de Contas.', null, 'O TCU não pertence ao Judiciário.'],
  ['TCU e contas', 'APRECIA as contas do Presidente e JULGA as dos demais administradores.', null, 'Quem julga as contas do Presidente é o Congresso Nacional.'],
  ['Responsabilidade do Estado', 'Objetiva: basta conduta, dano e ligação entre eles.', 'Vale também para empresa privada que presta serviço público.', 'O agente responde só com dolo ou culpa, em ação de regresso.'],
  ['O que exclui', 'Culpa exclusiva da vítima, de terceiro ou força maior.', null, 'Culpa concorrente da vítima só reduz a indenização.']
], questoes: [
  ['Quem julga as contas do Presidente da República?', 'Congresso Nacional', ['Tribunal de Contas da União', 'Supremo Tribunal Federal', 'Controladoria-Geral da União'], 'O TCU apenas aprecia e emite parecer prévio.'],
  ['Para o Estado indenizar com base no art. 37, § 6º, é preciso provar:', 'conduta, dano e nexo causal', ['dolo do agente', 'culpa do agente', 'má-fé do Estado'], 'A responsabilidade é objetiva: não se discute culpa.'],
  ['Na ação de regresso contra o agente, exige-se:', 'dolo ou culpa', ['apenas o dano', 'somente dolo', 'condenação criminal'], 'A responsabilidade do agente é subjetiva.'],
  ['O controle externo é exercido pelo:', 'Poder Legislativo, com auxílio do Tribunal de Contas', ['Poder Judiciário', 'próprio órgão controlado', 'Ministério Público'], 'O controle feito dentro do próprio Poder é o interno.'],
  ['Se a vítima teve culpa exclusiva pelo dano, o Estado:', 'não responde', ['responde integralmente', 'responde pela metade', 'só responde se houver dolo'], 'Se a culpa for concorrente, a indenização diminui.']
] },
{ id: 'cf37', nome: 'CF e Lei 8.112: servidores', regras: [
  ['Concurso', 'Validade de até 2 anos, prorrogável uma vez por igual período.', null, 'Cargo em comissão é de livre nomeação e exoneração.'],
  ['Acumulação', 'Regra: proibida. Exceções, com horários compatíveis: dois de professor; um de professor com outro de qualquer natureza; dois da área da saúde com profissão regulamentada.', null, 'Mudou com a Emenda 138/2025: antes, o outro cargo do professor tinha de ser técnico ou científico.'],
  ['Estabilidade', '3 anos de efetivo exercício e avaliação especial de desempenho.', null, 'Só para cargo efetivo.'],
  ['Prazos da Lei 8.112', 'Posse em 30 dias da nomeação publicada. Exercício em 15 dias da posse.', null, 'Não tomou posse: nomeação sem efeito. Não entrou em exercício: exonerado.'],
  ['Exoneração e demissão', 'Demissão é punição. Exoneração não é.', null, null],
  ['Penalidades', 'Advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo ou função comissionada.', null, 'A suspensão vai até 90 dias.']
], treinos: [{ pergunta: 'Como se chama? “{}”', grupos: {
  'Reintegração': ['Volta do servidor estável com demissão invalidada'],
  'Reversão': ['Volta do aposentado à atividade'],
  'Recondução': ['Volta do estável ao cargo anterior'],
  'Readaptação': ['Mudança de cargo por limitação física ou mental'],
  'Exoneração': ['Saída do cargo a pedido, sem caráter de punição']
} }], questoes: [
  ['Quanto tempo de efetivo exercício a CF exige para a estabilidade?', '3 anos', ['2 anos', '5 anos', '1 ano'], 'E ainda avaliação especial de desempenho.'],
  ['O prazo máximo inicial de validade do concurso é de:', '2 anos', ['1 ano', '3 anos', '4 anos'], 'Pode ser prorrogado uma vez, por igual período.'],
  ['A posse deve ocorrer em quantos dias após a publicação da nomeação?', '30', ['15', '10', '60'], 'Quinze dias é o prazo para entrar em exercício.'],
  ['Qual acumulação a CF permite, se os horários forem compatíveis?', 'dois cargos de professor', ['dois cargos administrativos', 'dois cargos técnicos', 'três cargos de professor'], 'É uma das exceções do art. 37, XVI.']
] },
{ id: 'improbidade', nome: 'Improbidade e Código de Ética', regras: [
  ['Exige dolo', 'Desde 2021, só há improbidade com intenção.', null, 'Erro sem intenção não é improbidade.'],
  ['Três tipos', 'Art. 9º: enriquecimento ilícito. Art. 10: prejuízo ao erário. Art. 11: violação dos princípios.', null, null],
  ['Suspensão dos direitos políticos', 'Enriquecimento: até 14 anos. Prejuízo: até 12 anos.', null, 'Violação de princípios: não há essa suspensão, mas há multa de até 24 vezes a remuneração.'],
  ['Prescrição', '8 anos do fato ou do fim da infração permanente.', null, null],
  ['Decreto 1.171: ética', 'O servidor não decide só entre legal e ilegal, mas também entre honesto e desonesto.', null, 'A única pena da Comissão de Ética é a censura.']
], treinos: [{ pergunta: 'Que tipo de improbidade é? “{}” (com dolo)', grupos: {
  'Enriquecimento ilícito': ['Receber propina para acelerar processo', 'Usar máquina pública em obra particular própria'],
  'Prejuízo ao erário': ['Permitir que terceiro se aproprie de bem público', 'Dispensar licitação indevidamente, causando perda ao patrimônio'],
  'Violação dos princípios': ['Frustrar a concorrência de concurso para beneficiar alguém', 'Negar publicidade a atos oficiais, sem motivo legal']
} }], questoes: [
  ['A suspensão dos direitos políticos por enriquecimento ilícito pode chegar a:', '14 anos', ['12 anos', '8 anos', '10 anos'], 'Doze anos é o limite no caso de prejuízo ao erário.'],
  ['A pena aplicável pela Comissão de Ética do Decreto 1.171 é:', 'censura', ['advertência', 'suspensão', 'demissão'], 'As outras são penalidades da Lei 8.112.'],
  ['Um erro por descuido, sem intenção, que causou prejuízo:', 'não configura improbidade', ['é improbidade culposa', 'é enriquecimento ilícito', 'gera suspensão de direitos políticos'], 'Hoje a lei exige dolo. Outras responsabilidades ainda podem existir.']
] },
{ id: 'leis', nome: 'Licitações, processo, LRF, LAI e LGPD', regras: [
  ['Modalidades (14.133)', 'Pregão, concorrência, concurso, leilão e diálogo competitivo.', null, 'Tomada de preços e convite não existem mais.'],
  ['Fases (14.133)', 'Preparatória, edital, propostas e lances, julgamento, habilitação, recursos e homologação.', null, 'Em regra, o julgamento vem ANTES da habilitação.'],
  ['Licitação dispensável e inexigível', 'Inexigível: competição inviável. Dispensável: a lei permite não licitar.', 'artista consagrado = inexigível', null],
  ['Lei 9.784', 'Recurso: 10 dias, no máximo 3 instâncias. Decisão: até 30 dias, prorrogáveis por mais 30.', null, 'Não se delega: ato normativo, decisão de recurso e competência exclusiva.'],
  ['LRF (LC 101)', 'Pessoal: União até 50% da receita corrente líquida; Estados e Municípios, 60%.', null, 'Alerta a partir de 90% do limite; limite prudencial em 95%.'],
  ['LAI (12.527)', 'Resposta em até 20 dias, mais 10. Recurso em 10 dias.', null, 'Sigilo: reservada, 5 anos; secreta, 15; ultrassecreta, 25.'],
  ['LGPD (13.709)', 'Controlador decide; operador executa; encarregado faz a comunicação.', null, 'Dados sensíveis: saúde, religião, raça, opinião política, biometria, entre outros. CPF não é dado sensível.']
], treinos: [{ pergunta: 'Qual modalidade de licitação? “{}”', grupos: {
  'Pregão': ['Compra de bens e serviços comuns'],
  'Concurso': ['Escolha de trabalho técnico, científico ou artístico, com prêmio'],
  'Leilão': ['Venda de imóveis ou de bens móveis inservíveis'],
  'Diálogo competitivo': ['Conversa com licitantes para desenvolver solução inovadora'],
  'Concorrência': ['Contratação de obras e serviços especiais']
} }], questoes: [
  ['Qual NÃO é modalidade da Lei 14.133?', 'tomada de preços', ['pregão', 'leilão', 'diálogo competitivo'], 'Convite e tomada de preços eram da lei antiga.'],
  ['Prazo máximo de sigilo da informação secreta:', '15 anos', ['5 anos', '25 anos', '10 anos'], 'Reservada 5, secreta 15, ultrassecreta 25.'],
  ['Prazo para recurso na Lei 9.784, salvo regra específica:', '10 dias', ['5 dias', '15 dias', '30 dias'], 'Contado da ciência ou divulgação oficial da decisão.'],
  ['Limite de despesa com pessoal dos Municípios, na LRF:', '60% da receita corrente líquida', ['50% da receita corrente líquida', '40% da receita total', '70% da receita corrente líquida'], 'Cinquenta por cento é o limite da União.'],
  ['Qual é dado pessoal sensível?', 'convicção religiosa', ['nome completo', 'CPF', 'endereço'], 'A LGPD lista os dados sensíveis no art. 5º.']
] },
{ id: 'orcamento', nome: 'Orçamento público', regras: [
  ['PPA, LDO e LOA', 'PPA: 4 anos, com diretrizes, objetivos e metas. LDO: metas e prioridades. LOA: receitas e despesas do ano.', null, null],
  ['Princípios', 'Unidade: um só orçamento. Universalidade: todas as receitas e despesas. Anualidade: um ano. Exclusividade: só receita e despesa. Orçamento bruto: valores sem descontos.', null, 'A exclusividade tem exceções: autorização para crédito suplementar e para operação de crédito.'],
  ['Estágios da despesa', 'Empenho, liquidação e pagamento, nessa ordem.', null, 'Liquidar é conferir, não pagar.'],
  ['Créditos adicionais', 'Suplementar: reforça. Especial: despesa sem dotação. Extraordinário: urgente e imprevisível.', null, null]
], treinos: [{ pergunta: 'O que é? “{}”', grupos: {
  'Empenho': ['Reserva do valor para a despesa'],
  'Liquidação': ['Conferência do direito do credor'],
  'Crédito suplementar': ['Reforço de dotação que já existe'],
  'Crédito especial': ['Verba para despesa sem dotação específica'],
  'Crédito extraordinário': ['Verba para calamidade pública']
} }], questoes: [
  ['A lei que orienta a elaboração do orçamento anual é:', 'LDO', ['LOA', 'PPA', 'LRF'], 'Ela liga o PPA à LOA.'],
  ['A ordem correta dos estágios da despesa é:', 'empenho, liquidação e pagamento', ['liquidação, empenho e pagamento', 'pagamento, empenho e liquidação', 'empenho, pagamento e liquidação'], 'Reserva, confere e paga.'],
  ['Todas as receitas e despesas devem estar no orçamento. É o princípio da:', 'universalidade', ['unidade', 'exclusividade', 'anualidade'], 'Universalidade = todas.']
] }
] };

ESTUDO.ti = { nome: 'TI', topicos: [
{ id: 'hardware', nome: 'Hardware', regras: [
  ['Processador', 'ULA calcula; UC controla; registradores guardam dados imediatos.', null, null],
  ['Hierarquia de memória', 'Do mais rápido ao mais lento: registradores, cache, RAM, SSD, HD.', null, 'Quanto mais rápida, em geral, menor e mais cara.'],
  ['Volátil ou não', 'RAM e cache perdem os dados sem energia. ROM, SSD e HD, não.', null, null],
  ['Unidades', '1 byte = 8 bits. 1 KB = 1.024 bytes (uso tradicional).', null, 'Velocidade de internet é em bits (Mbps); arquivo, em bytes (MB).']
], treinos: [{ pergunta: 'Que tipo de periférico é: {}?', grupos: {
  'Entrada': ['teclado', 'mouse', 'scanner', 'microfone', 'leitor de código de barras'],
  'Saída': ['impressora comum', 'caixa de som', 'projetor'],
  'Entrada e saída': ['tela sensível ao toque', 'multifuncional', 'headset com microfone']
} }], questoes: [
  ['Qual memória é a mais rápida?', 'registradores', ['cache L1', 'RAM', 'SSD'], 'Ficam dentro do processador.'],
  ['Qual parte da CPU faz os cálculos e as operações lógicas?', 'ULA', ['UC', 'BIOS', 'barramento'], 'Unidade Lógica e Aritmética.'],
  ['Um arquivo de 100 MB, em uma conexão de 100 Mbps, leva no mínimo cerca de:', '8 segundos', ['1 segundo', '100 segundos', '80 segundos'], '100 MB = 800 megabits; 800 ÷ 100 = 8.']
] },
{ id: 'algoritmos', nome: 'Lógica e estruturas de dados', regras: [
  ['Álgebra booleana', 'E: só é verdadeiro se tudo for. OU: basta um. NÃO: inverte. XOR: só se forem diferentes.', null, 'Negação de (A e B) = não A ou não B.'],
  ['Pilha e fila', 'Pilha: último a entrar, primeiro a sair. Fila: primeiro a entrar, primeiro a sair.', null, null],
  ['Array e lista encadeada', 'Array: acesso direto por índice. Lista: fácil inserir e remover, mas o acesso é sequencial.', null, null],
  ['Árvore e grafo', 'Árvore: hierárquica e sem ciclos. Grafo: vértices ligados por arestas, com ou sem ciclos.', null, 'Toda árvore é um grafo, mas nem todo grafo é árvore.'],
  ['Buscas', 'Sequencial: O(n). Binária: O(log n), só em lista ordenada.', null, null]
], treinos: [{ pergunta: 'Qual estrutura combina com: {}?', grupos: {
  'Pilha': ['desfazer (Ctrl+Z)', 'chamadas de função recursiva'],
  'Fila': ['documentos esperando a impressora', 'atendimento por ordem de chegada'],
  'Árvore': ['pastas e subpastas', 'organograma'],
  'Grafo': ['mapa de cidades e estradas', 'rede de amizades']
} }], questoes: [
  ['A = verdadeiro e B = falso. Quanto vale (A OU B) E (NÃO B)?', 'verdadeiro', ['falso', 'indefinido'], '(V ou F) = V; não F = V; V e V = V.'],
  ['Empilhei 1, 2, 3 e desempilhei uma vez. Qual saiu?', '3', ['1', '2'], 'Na pilha, sai o último que entrou.'],
  ['A negação de “estudo E trabalho” é:', 'não estudo OU não trabalho', ['não estudo E não trabalho', 'estudo OU trabalho', 'se estudo, não trabalho'], 'Lei de De Morgan: troca E por OU e nega as partes.'],
  ['Com x = 0, repete-se 4 vezes x = x + 2. Quanto vale x no fim?', '8', ['6', '4', '10'], '2, 4, 6, 8.'],
  ['Quantas comparações, no máximo, a busca binária faz em 1.000 itens ordenados?', 'cerca de 10', ['1.000', '500', '100'], 'Cada passo corta a lista ao meio: 2 elevado a 10 = 1.024.']
] },
{ id: 'programacao', nome: 'Programação e orientação a objetos', regras: [
  ['Pilares', 'Abstração, encapsulamento, herança e polimorfismo.', null, null],
  ['Sobrecarga e sobrescrita', 'Sobrecarga: mesmo nome, parâmetros diferentes. Sobrescrita: subclasse refaz o método.', null, null],
  ['Interface e classe abstrata', 'Nenhuma das duas pode ser instanciada. Em Java: extends para uma classe; implements para várias interfaces.', null, null],
  ['Visibilidade em Java', 'private: só a classe. Sem modificador: pacote. protected: pacote e subclasses. public: todos.', null, null],
  ['Laços', 'while testa antes; do-while executa ao menos uma vez; for é usado quando se sabe a contagem.', null, null],
  ['JavaScript', 'let e const têm escopo de bloco. === compara valor e tipo; == converte antes.', '5 == "5" é verdadeiro; 5 === "5" é falso', null],
  ['TypeScript, PHP e Shell', 'TypeScript: JavaScript com tipos, convertido em JavaScript. PHP: roda no servidor, variáveis com $. Shell: automatiza comandos.', null, null]
], treinos: [{ pergunta: 'Qual conceito aparece? “{}”', grupos: {
  'Encapsulamento': ['Atributo privado com acesso por métodos'],
  'Herança': ['Classe Carro extends Veiculo'],
  'Polimorfismo': ['O mesmo método emitirSom() age diferente em Gato e Cachorro'],
  'Sobrecarga': ['somar(a, b) e somar(a, b, c) na mesma classe']
} }], questoes: [
  ['Qual laço executa pelo menos uma vez?', 'do-while', ['while', 'for', 'foreach'], 'O teste fica no final.'],
  ['Em JavaScript, 5 === "5" resulta em:', 'false', ['true', 'erro de sintaxe', 'undefined'], 'Os tipos são diferentes: número e texto.'],
  ['Em Java, uma classe pode:', 'implementar várias interfaces', ['herdar de várias classes', 'instanciar uma interface diretamente', 'herdar de classe final'], 'A herança de classes é simples.'],
  ['Qual modificador dá acesso só à própria classe?', 'private', ['protected', 'public', 'static'], 'É o mais restrito.'],
  ['O bytecode Java é executado por:', 'JVM', ['navegador', 'compilador javac', 'sistema operacional diretamente'], 'O javac gera o bytecode; a JVM o executa.']
] },
{ id: 'web', nome: 'Web', regras: [
  ['Métodos HTTP', 'GET busca, POST cria ou envia, PUT substitui, PATCH altera parte, DELETE apaga.', null, null],
  ['Códigos', '2xx sucesso, 3xx redirecionamento, 4xx erro do cliente, 5xx erro do servidor.', '200 OK, 301 movido, 401 não autenticado, 403 proibido, 404 não encontrado, 500 erro interno', '401: falta se identificar. 403: identificado, mas sem permissão.'],
  ['Versões', 'HTTP/1.1: texto. HTTP/2: várias requisições na mesma conexão. HTTP/3: usa QUIC, sobre UDP.', null, null],
  ['HTML, CSS e JavaScript', 'HTML estrutura, CSS dá aparência, JavaScript dá comportamento.', null, null],
  ['Ataques', 'Injeção de SQL: atinge o banco. XSS: script no navegador. CSRF: usa a sessão da vítima para agir sem ela querer.', null, null],
  ['Frameworks', 'Spring Boot, JSF e JPA: Java. Laravel: PHP. Nginx: servidor web e proxy reverso.', null, 'JPA é especificação de persistência; Hibernate é uma implementação.']
], treinos: [{ pergunta: 'O que significa o código HTTP {}?', grupos: {
  'Sucesso': ['200', '201', '204'],
  'Redirecionamento': ['301', '302'],
  'Erro do cliente': ['400', '401', '403', '404'],
  'Erro do servidor': ['500', '502', '503']
} }], questoes: [
  ['O usuário fez login, mas não tem permissão para a página. O código adequado é:', '403', ['401', '404', '500'], '401 seria falta de autenticação.'],
  ['Qual método HTTP é usado, em geral, para apenas consultar dados?', 'GET', ['POST', 'DELETE', 'PUT'], 'GET não deve alterar dados.'],
  ['A melhor defesa contra injeção de SQL é:', 'consulta parametrizada', ['usar método GET', 'esconder o código HTML', 'aumentar a memória do servidor'], 'O dado digitado não é tratado como comando.'],
  ['Laravel é um framework de:', 'PHP', ['Java', 'JavaScript', 'Python'], 'No Java, o edital cita Spring Boot, JSF e JPA.']
] },
{ id: 'projeto', nome: 'Projeto de sistemas', regras: [
  ['Processo Unificado', 'Fases: concepção, elaboração, construção e transição.', null, 'É iterativo e guiado por casos de uso.'],
  ['Diagramas UML', 'Estruturais: classes, objetos, componentes, implantação. Comportamentais: casos de uso, atividades, sequência, estados.', null, null],
  ['Include e extend', 'Include: sempre acontece. Extend: só em certas condições.', null, null],
  ['Agregação e composição', 'Agregação (losango vazio): a parte vive sem o todo. Composição (losango cheio): não vive.', 'time e jogador · casa e cômodo', null],
  ['Padrões de projeto', 'Criação: Singleton, Factory Method. Estruturais: Adapter, Facade. Comportamentais: Observer, Strategy.', null, null],
  ['Git', 'clone copia; add prepara; commit grava; push envia; pull traz; branch cria linha paralela; merge une.', null, null]
], treinos: [{ pergunta: 'Qual comando Git serve para: {}?', grupos: {
  'git clone': ['copiar um repositório remoto pela primeira vez'],
  'git commit': ['gravar as alterações no repositório local'],
  'git push': ['enviar os commits ao repositório remoto'],
  'git pull': ['trazer e integrar alterações do remoto'],
  'git merge': ['unir uma branch a outra']
} }, { pergunta: 'Requisito funcional ou não funcional? “{}”', grupos: {
  'Funcional': ['Emitir boletim', 'Cadastrar aluno', 'Gerar relatório de vendas'],
  'Não funcional': ['Responder em até 2 segundos', 'Ficar disponível 24 horas', 'Funcionar em celulares', 'Criptografar as senhas']
} }], questoes: [
  ['Qual teste é feito com participação do cliente, para validar o sistema?', 'aceitação', ['unidade', 'integração', 'estresse'], 'O cliente confirma se atende ao que pediu.'],
  ['Padrão que garante uma única instância da classe:', 'Singleton', ['Observer', 'Adapter', 'Strategy'], 'Single = único.'],
  ['Qual diagrama UML é estrutural?', 'classes', ['casos de uso', 'sequência', 'atividades'], 'Os outros mostram comportamento.']
] },
{ id: 'banco', nome: 'Banco de dados', regras: [
  ['Grupos SQL', 'DDL: CREATE, ALTER, DROP. DML: INSERT, UPDATE, DELETE. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK.', null, 'SELECT aparece como DQL ou como DML, conforme o autor.'],
  ['Ordem do SELECT', 'SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.', null, 'WHERE filtra linhas; HAVING filtra grupos.'],
  ['JOIN', 'INNER: só com par. LEFT: todas da esquerda. RIGHT: todas da direita. FULL: todas.', null, null],
  ['Modelo ER', 'Entidade vira tabela; atributo vira coluna. Relacionamento N:N vira tabela própria.', null, null],
  ['Formas normais', '1FN: valores atômicos. 2FN: sem dependência parcial da chave. 3FN: sem dependência transitiva.', null, null],
  ['ACID', 'Atomicidade, Consistência, Isolamento e Durabilidade.', null, null],
  ['DELETE, TRUNCATE e DROP', 'DELETE apaga linhas (aceita WHERE). TRUNCATE esvazia a tabela. DROP elimina a tabela.', null, 'DELETE sem WHERE apaga todas as linhas.']
], treinos: [{ pergunta: 'A que grupo SQL pertence {}?', grupos: {
  'DDL': ['CREATE', 'ALTER', 'DROP'], 'DML': ['INSERT', 'UPDATE', 'DELETE'],
  'DCL': ['GRANT', 'REVOKE'], 'TCL': ['COMMIT', 'ROLLBACK']
} }], questoes: [
  ['Para listar todos os clientes, mesmo sem pedido, com clientes à esquerda, usa-se:', 'LEFT JOIN', ['INNER JOIN', 'RIGHT JOIN', 'GROUP BY'], 'Traz todas as linhas da tabela da esquerda.'],
  ['Para filtrar o resultado de COUNT(*) por grupo, usa-se:', 'HAVING', ['WHERE', 'ORDER BY', 'DISTINCT'], 'HAVING age depois do agrupamento.'],
  ['Aluno e disciplina têm relação N:N. No banco relacional, cria-se:', 'uma tabela associativa', ['uma coluna com várias disciplinas', 'uma única tabela com tudo', 'uma trigger'], 'Ela guarda as chaves das duas tabelas.'],
  ['Qual comando desfaz uma transação não confirmada?', 'ROLLBACK', ['COMMIT', 'REVOKE', 'DROP'], 'COMMIT confirma; ROLLBACK desfaz.']
] },
{ id: 'linux', nome: 'Linux e sistemas operacionais', regras: [
  ['Permissões', 'Leitura = 4, escrita = 2, execução = 1. Ordem: dono, grupo, outros.', '755 = rwxr-xr-x · 644 = rw-r--r--', null],
  ['Pastas', '/etc: configurações. /home: usuários. /var: logs e dados variáveis. /bin: comandos. /root: pasta do root.', null, 'O diretório raiz é /; /root é só a pasta do administrador.'],
  ['Discos', 'MBR: até 4 partições primárias e 2 TB. GPT: moderno, supera esses limites.', null, null],
  ['Sistemas de arquivos', 'Linux: ext4. Windows: NTFS. FAT32: arquivos de até 4 GB.', null, null]
], treinos: [{ pergunta: 'Qual comando Linux serve para: {}?', grupos: {
  'ls': ['listar arquivos'], 'cd': ['mudar de pasta'], 'pwd': ['mostrar a pasta atual'], 'cp': ['copiar arquivo'],
  'mv': ['mover ou renomear'], 'rm': ['apagar arquivo'], 'chmod': ['alterar permissões'], 'chown': ['alterar o dono do arquivo'],
  'grep': ['procurar texto dentro de arquivos'], 'ps': ['listar processos'], 'kill': ['encerrar um processo'], 'passwd': ['trocar a senha']
} }], questoes: [
  ['chmod 640 dá ao grupo a permissão de:', 'somente leitura', ['leitura e escrita', 'nenhuma', 'execução'], 'Dono 6 (rw), grupo 4 (r), outros 0.'],
  ['rwxr-xr-x corresponde a:', '755', ['777', '644', '751'], '7 = rwx; 5 = r-x; 5 = r-x.'],
  ['Onde ficam, em geral, os arquivos de configuração no Linux?', '/etc', ['/home', '/var', '/bin'], 'Em /var ficam logs e dados que mudam.']
] },
{ id: 'redes', nome: 'Redes', regras: [
  ['Camadas OSI', '7 aplicação, 6 apresentação, 5 sessão, 4 transporte, 3 rede, 2 enlace, 1 física.', 'switch = 2 · roteador = 3 · TCP e UDP = 4', 'Existem switches de camada 3.'],
  ['IP', 'IPv4: 32 bits. IPv6: 128 bits. MAC: 48 bits.', null, 'Privados: 10.x.x.x, 172.16 a 172.31 e 192.168.x.x.'],
  ['Máscara', '/24 = 255.255.255.0, com 254 endereços para máquinas.', '/26 = 62 máquinas · /30 = 2', 'Conta: 2 elevado aos bits livres, menos 2.'],
  ['TCP e UDP', 'TCP: com conexão e confirmação. UDP: sem conexão, mais leve.', null, null],
  ['Sem fio', 'WEP é inseguro; WPA2 e WPA3 são os recomendados. 2,4 GHz alcança mais; 5 GHz é mais rápido.', null, null]
], treinos: [{ pergunta: 'Qual é a porta padrão do {}?', grupos: {
  '21': ['FTP (controle)'], '22': ['SSH'], '23': ['Telnet'], '25': ['SMTP'], '53': ['DNS'], '80': ['HTTP'],
  '161': ['SNMP'], '389': ['LDAP'], '443': ['HTTPS']
} }, { pergunta: 'Qual protocolo serve para: {}?', grupos: {
  'DNS': ['traduzir nome de site em IP'], 'DHCP': ['distribuir IP automaticamente'], 'SSH': ['acesso remoto seguro'],
  'SMTP': ['enviar e-mail'], 'FTP': ['transferir arquivos'], 'NFS': ['compartilhar pastas em rede, comum no Linux'],
  'LDAP': ['consultar diretório de usuários'], 'SNMP': ['monitorar equipamentos de rede'], 'IPsec': ['proteger o tráfego na camada de rede, como em VPN']
} }], questoes: [
  ['Quantas máquinas cabem em uma rede /26?', '62', ['64', '126', '30'], '32 − 26 = 6 bits; 64 − 2 = 62.'],
  ['Qual é um endereço IPv4 privado?', '192.168.0.10', ['8.8.8.8', '200.10.5.1', '172.40.0.1'], '172 só é privado de 172.16 a 172.31.'],
  ['Em qual camada OSI o roteador atua principalmente?', 'rede', ['enlace', 'transporte', 'aplicação'], 'É a camada 3.'],
  ['Para dois setores em VLANs diferentes se comunicarem, é preciso:', 'roteamento', ['cabo cruzado', 'servidor SMTP', 'mais memória no switch'], 'É necessário um equipamento de camada 3.']
] },
{ id: 'seguranca', nome: 'Segurança da informação', regras: [
  ['CID', 'Confidencialidade, Integridade e Disponibilidade.', null, 'Também cobram autenticidade e não repúdio.'],
  ['Criptografia', 'Simétrica: uma chave só (AES). Assimétrica: chave pública e privada (RSA).', null, 'Para sigilo: cifra-se com a chave pública de quem RECEBE.'],
  ['Assinatura digital', 'Assina-se com a chave privada de quem ENVIA. Garante autenticidade, integridade e não repúdio.', null, 'Não garante sigilo.'],
  ['Hash', 'Resumo de tamanho fixo, sem volta.', 'SHA-256', null],
  ['Malware', 'Vírus: precisa de hospedeiro. Worm: se espalha sozinho. Trojan: finge ser útil. Ransomware: cobra resgate. Spyware: espiona.', null, 'Phishing é golpe de engano, não um tipo de vírus.'],
  ['Normas', '27001: requisitos, certificável. 27002: controles. 27005: riscos. 15999: continuidade (depois, ISO 22301).', null, null],
  ['Tratamento de risco', 'Modificar (mitigar), reter (aceitar), evitar ou compartilhar (transferir).', 'Seguro = compartilhar.', 'O que sobra é o risco residual.'],
  ['Backup', 'Completo: tudo. Incremental: o que mudou desde o último backup. Diferencial: o que mudou desde o último completo.', null, null]
], treinos: [{ pergunta: 'Que ameaça é? “{}”', grupos: {
  'Vírus': ['Precisa de um arquivo hospedeiro para se espalhar'],
  'Worm': ['Espalha-se sozinho pela rede'],
  'Cavalo de Troia': ['Parece um programa útil, mas esconde ação maliciosa'],
  'Ransomware': ['Cifra os arquivos e cobra resgate'],
  'Spyware': ['Coleta dados do usuário sem ele saber'],
  'Phishing': ['Mensagem falsa do banco pedindo a senha']
} }, { pergunta: 'Que propriedade foi atingida? “{}”', grupos: {
  'Confidencialidade': ['Vazaram dados sigilosos.'],
  'Integridade': ['Alteraram notas no sistema sem autorização.'],
  'Disponibilidade': ['O site caiu por ataque de negação de serviço.'],
  'Autenticidade': ['Alguém enviou mensagem fingindo ser o diretor.']
} }], questoes: [
  ['Para enviar mensagem sigilosa a Ana com criptografia assimétrica, uso:', 'a chave pública de Ana', ['a minha chave privada', 'a chave privada de Ana', 'a minha chave pública'], 'Só a chave privada de Ana decifra.'],
  ['A assinatura digital NÃO garante, por si só:', 'confidencialidade', ['autenticidade', 'integridade', 'não repúdio'], 'Ela não esconde o conteúdo.'],
  ['Qual norma permite certificar o sistema de gestão da organização?', 'ISO/IEC 27001', ['ISO/IEC 27002', 'ISO/IEC 27005', 'NBR 15999'], 'A 27002 é guia de controles.'],
  ['Contratar seguro contra incidentes é exemplo de:', 'compartilhar o risco', ['evitar o risco', 'eliminar o risco', 'aceitar o risco'], 'Parte do impacto financeiro passa a terceiro.'],
  ['O backup que copia tudo o que mudou desde o último completo é o:', 'diferencial', ['incremental', 'espelho', 'completo'], 'O incremental considera o último backup de qualquer tipo.']
] }
] };

// Conferido no texto do Planalto em dezembro de 2026 (até a Emenda 143).
ESTUDO.constitucional = { nome: 'Direito Constitucional', topicos: [
{ id: 'cf5', nome: 'Fundamentos, direitos e garantias (arts. 1º a 5º)', regras: [
  ['Fundamentos: SO-CI-DI-VA-PLU', 'Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político.', null, 'Objetivos (art. 3º) começam com verbo: construir, garantir, erradicar, promover.'],
  ['Pensamento', 'É livre a manifestação do pensamento, vedado o anonimato.', null, null],
  ['Casa inviolável', 'Sem consentimento, entra-se em flagrante, desastre ou socorro, a qualquer hora; por ordem judicial, só de dia.', null, 'A ordem judicial não autoriza, em regra, entrar à noite.'],
  ['Reunião', 'Pacífica, sem armas, em local aberto, sem autorização. Exige só aviso prévio.', null, 'Aviso não é pedido de autorização.'],
  ['Remédios constitucionais', 'Habeas corpus: locomoção. Habeas data: informação sobre a própria pessoa. Mandado de segurança: direito líquido e certo. Mandado de injunção: falta de norma. Ação popular: proposta por cidadão.', null, 'Habeas corpus e habeas data são gratuitos.'],
  ['Nacionalidade e voto', 'Voto obrigatório: maiores de 18 anos. Facultativo: analfabetos, maiores de 70 e jovens de 16 e 17.', null, 'O analfabeto pode votar, mas não pode ser eleito.']
], treinos: [{ pergunta: 'Qual remédio usar? “{}”', grupos: {
  'Habeas corpus': ['Pessoa presa ilegalmente.', 'Ameaça à liberdade de ir e vir.'],
  'Habeas data': ['Corrigir dados pessoais em banco público, após recusa.'],
  'Mandado de segurança': ['Direito líquido e certo violado por autoridade.'],
  'Mandado de injunção': ['Falta de norma impede o exercício de um direito.'],
  'Ação popular': ['Cidadão quer anular ato lesivo ao patrimônio público.']
} }], questoes: [
  ['Qual é FUNDAMENTO da República?', 'dignidade da pessoa humana', ['erradicar a pobreza', 'garantir o desenvolvimento nacional', 'promover o bem de todos'], 'As outras são objetivos fundamentais (começam com verbo).'],
  ['A reunião pacífica em praça pública exige:', 'aviso prévio à autoridade', ['autorização prévia', 'alvará judicial', 'pagamento de taxa'], 'A CF dispensa autorização.'],
  ['O analfabeto:', 'pode votar, mas é inelegível', ['não pode votar', 'é obrigado a votar', 'pode votar e ser eleito'], 'O voto é facultativo, e ele não pode ser eleito.']
] },
{ id: 'normas', nome: 'Tipos de normas e formas do Estado', regras: [
  ['As quatro formas', 'Forma de governo: república. Forma de Estado: federação. Sistema: presidencialista. Regime: democrático.', null, 'A banca troca os nomes: federação NÃO é forma de governo.'],
  ['Objetivos (art. 3º)', 'Construir sociedade livre, justa e solidária; garantir o desenvolvimento; erradicar a pobreza; promover o bem de todos.', 'CON-GA-ERRA-PRO', 'Todos começam com verbo. Fundamentos, não.'],
  ['Relações internacionais (art. 4º)', 'Independência nacional, direitos humanos, não intervenção, igualdade entre os Estados, defesa da paz, repúdio ao terrorismo e ao racismo, asilo político, entre outros.', null, null],
  ['Eficácia das normas', 'Plena: já vale toda. Contida: já vale, mas a lei pode restringir. Limitada: depende de lei.', 'Contida: livre exercício de profissão, atendidas as qualificações da lei.', 'Os direitos fundamentais têm aplicação imediata (art. 5º, § 1º).']
], treinos: [{ pergunta: 'Fundamento, objetivo ou princípio internacional? “{}”', grupos: {
  'Fundamento (art. 1º)': ['soberania', 'cidadania', 'dignidade da pessoa humana', 'pluralismo político'],
  'Objetivo (art. 3º)': ['erradicar a pobreza', 'garantir o desenvolvimento nacional', 'construir uma sociedade livre, justa e solidária'],
  'Princípio internacional (art. 4º)': ['não intervenção', 'concessão de asilo político', 'defesa da paz', 'igualdade entre os Estados']
} }], questoes: [
  ['A federação é a forma de:', 'Estado', ['governo', 'regime político', 'sistema de governo'], 'Forma de governo é a república.'],
  ['Norma que já produz efeitos, mas pode ser restringida por lei, tem eficácia:', 'contida', ['limitada', 'plena', 'programática'], 'A limitada é que depende de lei para produzir todos os efeitos.']
] },
{ id: 'sociais', nome: 'Direitos sociais (arts. 6º a 11)', regras: [
  ['Quais são', 'Educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância e assistência aos desamparados.', null, 'Alimentação e transporte entraram por emenda.'],
  ['Jornada: mudou em 2026', 'Até 8 horas por dia e 40 por semana (Emenda 141/2026).', null, 'A redução é gradual: 42 horas a partir de 2 meses da publicação e 40 horas um ano depois. Material antigo traz 44 horas.'],
  ['Repouso: mudou em 2026', 'Repouso semanal remunerado de 2 dias, um deles preferencialmente aos domingos.', null, 'Preferencialmente não é obrigatoriamente.'],
  ['Outros direitos', 'Férias com pelo menos 1/3 a mais; hora extra com pelo menos 50% a mais; licença à gestante de 120 dias.', null, null],
  ['Sindicato', 'Ninguém é obrigado a se filiar. Só pode haver um sindicato da categoria por base territorial, que não pode ser menor que um Município.', null, 'Criar sindicato não depende de autorização do Estado, só de registro.']
], questoes: [
  ['Pelo texto atual da CF, a duração semanal do trabalho normal é de até:', '40 horas', ['44 horas', '36 horas', '48 horas'], 'A Emenda 141/2026 reduziu de 44 para 40, com transição.'],
  ['As férias devem ser pagas com, no mínimo:', '1/3 a mais que o salário', ['1/2 a mais que o salário', '1/4 a mais que o salário', 'o mesmo valor do salário'], 'É o terço constitucional.'],
  ['Duração da licença à gestante prevista na CF:', '120 dias', ['90 dias', '180 dias', '150 dias'], 'Outras normas podem ampliar, mas a CF garante 120.'],
  ['Qual é direito social do art. 6º?', 'moradia', ['propriedade', 'liberdade de crença', 'direito de reunião'], 'Os outros são direitos individuais do art. 5º.'],
  ['A hora extra deve ser paga com acréscimo mínimo de:', '50%', ['20%', '30%', '100%'], 'É o mínimo da CF; acordo pode prever mais.']
] },
{ id: 'politicos', nome: 'Nacionalidade e direitos políticos (arts. 12 a 17)', regras: [
  ['Nato', 'Em regra, quem nasce no Brasil, mesmo com pais estrangeiros, desde que eles não estejam a serviço do país deles.', null, 'Também pode ser nato quem nasce fora, filho de brasileiro, nas condições da CF.'],
  ['Naturalizado', 'De país de língua portuguesa: 1 ano ininterrupto e idoneidade moral. Outros: mais de 15 anos ininterruptos, sem condenação penal, e pedido.', null, null],
  ['Perda da nacionalidade', 'Por fraude na naturalização ou atentado contra a ordem constitucional, e por pedido expresso.', null, 'Desde a Emenda 131/2023, adquirir outra nacionalidade não faz perder a brasileira.'],
  ['Voto', 'Obrigatório para maiores de 18. Facultativo para analfabetos, maiores de 70 e jovens de 16 e 17.', null, null],
  ['Idades mínimas', '35: Presidente, Vice e Senador. 30: Governador e Vice. 21: Deputado, Prefeito, Vice e juiz de paz. 18: Vereador.', 'telefone 3530-2118', null],
  ['Perda ou suspensão dos direitos políticos', 'Cancelamento da naturalização, incapacidade civil absoluta, condenação criminal definitiva, recusa de obrigação a todos imposta e improbidade.', null, 'A CASSAÇÃO é proibida. A Emenda 142/2026 incluiu a prisão provisória, durante o recolhimento.'],
  ['Partidos', 'É livre a criação. Têm caráter nacional e não podem receber dinheiro de governo ou entidade estrangeira.', null, 'Registram o estatuto no TSE depois de adquirir personalidade jurídica.']
], treinos: [{ pergunta: 'Qual é a idade mínima para {}?', grupos: {
  '35 anos': ['Presidente da República', 'Senador'], '30 anos': ['Governador'],
  '21 anos': ['Deputado Federal', 'Prefeito'], '18 anos': ['Vereador']
} }, { pergunta: 'O cargo de {} é:', grupos: {
  'privativo de brasileiro nato': ['Presidente da República', 'Ministro do STF', 'Presidente da Câmara dos Deputados', 'diplomata de carreira', 'Ministro da Defesa'],
  'aberto também a naturalizado': ['Ministro do STJ', 'Senador (sem presidir o Senado)', 'Governador', 'Ministro da Educação']
} }], questoes: [
  ['O voto é facultativo para:', 'maiores de 70 anos', ['maiores de 60 anos', 'maiores de 65 anos', 'quem tem 18 anos'], 'Também para analfabetos e jovens de 16 e 17.'],
  ['O que a CF proíbe, em relação aos direitos políticos?', 'a cassação', ['a perda', 'a suspensão', 'a inelegibilidade'], 'Perda e suspensão existem nos casos previstos.']
] },
{ id: 'estado', nome: 'Organização do Estado (arts. 18 a 36)', regras: [
  ['Entes', 'União, Estados, DF e Municípios, todos autônomos.', null, 'Território não é ente autônomo: integra a União.'],
  ['Art. 21 e art. 22', 'Art. 21, exclusiva: FAZER, indelegável. Art. 22, privativa: LEGISLAR, delegável aos Estados por lei complementar.', 'emitir moeda (21) · direito penal, civil e do trabalho (22)', null],
  ['Art. 23 e art. 24', 'Art. 23, comum: FAZER, todos os entes. Art. 24, concorrente: LEGISLAR, União, Estados e DF.', 'cuidar da saúde (23) · direito tributário e financeiro (24)', 'Concorrente: a União fica nas normas gerais. Sem elas, o Estado legisla plenamente.'],
  ['Estados e Municípios', 'Estados ficam com o que a CF não proíbe (competência residual). Municípios tratam de assunto de interesse local.', null, 'O DF acumula competências de Estado e de Município.'],
  ['Vedações (art. 19)', 'Não podem adotar religião oficial, recusar fé a documentos públicos nem criar distinções entre brasileiros.', null, 'É permitida a colaboração com igrejas por interesse público, na forma da lei.']
], treinos: [{ pergunta: 'Que competência é? “{}”', grupos: {
  'Exclusiva da União (art. 21)': ['emitir moeda', 'declarar a guerra e celebrar a paz', 'manter o serviço postal'],
  'Privativa da União (art. 22)': ['legislar sobre direito penal', 'legislar sobre direito do trabalho', 'legislar sobre trânsito e transporte'],
  'Comum a todos os entes (art. 23)': ['cuidar da saúde e da assistência pública', 'proteger o meio ambiente', 'combater as causas da pobreza'],
  'Concorrente (art. 24)': ['legislar sobre direito tributário', 'legislar sobre orçamento']
} }], questoes: [
  ['Se não houver lei federal de normas gerais, na competência concorrente o Estado:', 'legisla plenamente', ['fica impedido de legislar', 'precisa de autorização do STF', 'só pode editar decreto'], 'Se depois vier lei federal, ela suspende a estadual no que for contrária.'],
  ['Legislar sobre assunto de interesse local cabe:', 'ao Município', ['ao Estado', 'à União', 'ao Território'], 'Art. 30 da CF.']
] },
{ id: 'legislativo', nome: 'Poder Legislativo e leis (arts. 44 a 75)', regras: [
  ['Congresso', 'Câmara (representa o povo, sistema proporcional) e Senado (representa Estados e DF, sistema majoritário).', null, 'Deputado: 4 anos. Senador: 8 anos, com 3 por Estado e pelo DF.'],
  ['Ordinária e complementar', 'Ordinária: maioria simples. Complementar: maioria absoluta e só nos casos que a CF indica.', null, 'Não há hierarquia entre elas: muda a matéria e o quórum.'],
  ['Emenda', '2 turnos em cada Casa, 3/5 dos votos. Sem sanção presidencial.', null, 'Não se emenda a CF durante intervenção federal, estado de defesa ou estado de sítio.'],
  ['Quem propõe emenda', '1/3 da Câmara ou do Senado, o Presidente ou mais da metade das Assembleias Legislativas.', null, 'Não há iniciativa popular expressa na CF para emenda.'],
  ['Medida provisória', '60 dias, prorrogáveis uma vez por mais 60.', null, 'Trata-se de relevância E urgência, as duas juntas.'],
  ['Veto', '15 dias úteis para vetar. O Congresso aprecia em 30 dias, em sessão conjunta, e derruba por maioria absoluta.', null, 'O silêncio do Presidente é sanção.'],
  ['CPI', '1/3 dos membros, fato determinado e prazo certo.', null, 'Não pode determinar interceptação telefônica nem, em regra, prisão, salvo em flagrante.']
], treinos: [{ pergunta: 'Qual é o quórum para: {}?', grupos: {
  '3/5 dos membros, em dois turnos': ['aprovar emenda constitucional'],
  'maioria absoluta': ['aprovar lei complementar', 'derrubar veto presidencial'],
  'maioria simples': ['aprovar lei ordinária'],
  '1/3 dos membros': ['criar CPI'],
  '2/3 dos membros': ['a Câmara autorizar processo contra o Presidente', 'o STF aprovar súmula vinculante']
} }], questoes: [
  ['O mandato do Senador dura:', '8 anos', ['4 anos', '6 anos', '5 anos'], 'Duas legislaturas de quatro anos.'],
  ['Qual NÃO é cláusula pétrea expressa?', 'voto obrigatório', ['voto secreto', 'separação dos Poderes', 'forma federativa de Estado'], 'O voto protegido é direto, secreto, universal e periódico.'],
  ['Prazo do Presidente para sancionar ou vetar:', '15 dias úteis', ['15 dias corridos', '30 dias', '10 dias úteis'], 'Se não se manifestar, há sanção tácita.']
] },
{ id: 'executivo', nome: 'Poder Executivo (arts. 76 a 91)', regras: [
  ['Presidente', 'É chefe de Estado e chefe de governo. Mandato de 4 anos, com uma reeleição seguida.', null, 'O próximo mandato começa em 5 de janeiro (Emenda 111/2021).'],
  ['Substituição', 'Vice, Presidente da Câmara, Presidente do Senado e Presidente do STF, nessa ordem.', null, 'Só o Vice SUCEDE de forma definitiva; os outros exercem temporariamente.'],
  ['Vagos os dois cargos', 'Nos dois primeiros anos: eleição direta em 90 dias. Nos dois últimos: eleição pelo Congresso em 30 dias.', null, 'Os eleitos só completam o mandato.'],
  ['Julgamento', 'Câmara autoriza por 2/3. Crime comum: STF. Crime de responsabilidade: Senado.', null, null],
  ['Decretos', 'O regulamentar detalha a lei. O autônomo organiza a Administração sem aumentar despesa nem criar ou extinguir órgão, e extingue cargo VAGO.', null, null]
], questoes: [
  ['Quem julga o Presidente por crime de responsabilidade?', 'Senado Federal', ['STF', 'Câmara dos Deputados', 'STJ'], 'A Câmara autoriza; o Senado julga.'],
  ['Quem julga o Presidente por crime comum ligado ao mandato?', 'STF', ['Senado Federal', 'STJ', 'Congresso Nacional'], 'Também depende de autorização de 2/3 da Câmara.'],
  ['Depois do Vice, quem é o primeiro na linha de substituição?', 'Presidente da Câmara', ['Presidente do Senado', 'Presidente do STF', 'Ministro da Justiça'], 'A ordem é Câmara, Senado e STF.'],
  ['Por decreto autônomo, o Presidente pode:', 'extinguir cargo público vago', ['criar ministério', 'criar cargo público', 'aumentar despesa'], 'Se o cargo estiver ocupado, é preciso lei.'],
  ['Vagos os dois cargos no terceiro ano do mandato, a eleição será:', 'pelo Congresso, em 30 dias', ['direta, em 90 dias', 'pelo STF, em 30 dias', 'direta, em 30 dias'], 'Nos dois últimos anos, a eleição é indireta.']
] },
{ id: 'judiciario', nome: 'Judiciário e funções essenciais (arts. 92 a 135)', regras: [
  ['STF e STJ', 'STF: guarda a Constituição, 11 ministros. STJ: uniformiza a lei federal, no mínimo 33.', null, 'Recurso extraordinário vai ao STF; recurso especial, ao STJ.'],
  ['CNJ', 'Controla a atuação administrativa e financeira do Judiciário e os deveres dos juízes.', null, 'É órgão do Judiciário, mas não julga processos comuns nem controla o STF.'],
  ['Garantias do juiz', 'Vitaliciedade, inamovibilidade e irredutibilidade de subsídio.', null, 'Pode haver remoção por interesse público, com decisão por maioria absoluta do tribunal ou do CNJ.'],
  ['Ministério Público', 'Defende a ordem jurídica, o regime democrático e os interesses sociais e individuais indisponíveis.', null, 'Não representa judicialmente o governo.'],
  ['Advocacia Pública e Defensoria', 'A AGU representa a União. A Defensoria atende os necessitados.', null, null]
], treinos: [{ pergunta: 'A quem cabe: {}?', grupos: {
  'STF': ['guardar a Constituição', 'julgar recurso extraordinário'],
  'STJ': ['julgar recurso especial sobre lei federal'],
  'CNJ': ['controlar a atuação administrativa do Judiciário'],
  'Ministério Público': ['promover a ação penal pública'],
  'Defensoria Pública': ['defender de graça quem não pode pagar'],
  'AGU': ['representar a União em juízo']
} }], questoes: [
  ['Quantos ministros tem o STF?', '11', ['9', '33', '15'], 'O STJ tem no mínimo 33.'],
  ['No primeiro grau, o juiz se torna vitalício após:', '2 anos de exercício', ['3 anos de exercício', '1 ano de exercício', '5 anos de exercício'], 'Três anos é o prazo da estabilidade do servidor.'],
  ['O Ministério Público integra:', 'nenhum dos três Poderes', ['o Poder Judiciário', 'o Poder Executivo', 'o Poder Legislativo'], 'É instituição permanente e autônoma, função essencial à Justiça.']
] }
] };
