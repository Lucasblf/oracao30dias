// Conteúdo do quiz "Qual personagem da Bíblia viveu o que você está vivendo?"
// Versículos na Almeida Revista e Atualizada (ARA). Confira antes de anunciar.
window.QUIZ = {
  checkout: "https://pay.cakto.com.br/mcvycmv_1481946",
  precoDe: 67,
  precoPor: 27,
  prazo: "31/12",
  // Cole aqui a URL de um Google Apps Script para salvar os leads numa planilha (opcional).
  leadWebhook: "",
  // Prints de feedback: coloque os arquivos em /assets/feedback/1.jpg, 2.jpg ... até 6.jpg
  feedbacks: 6,
  // Depoimentos escritos (só de clientes reais, com autorização). Modelo:
  // { nome: "Ana Paula", cidade: "Recife - PE", texto: "o que ela escreveu" },
  // Para ver como fica com exemplos, abra o site com ?modelo no final do link.
  depoimentos: [
  ],

  areas: {
    saude: { emoji: "🙏", label: "Saúde (minha ou de quem eu amo)", titulo: "{nome}, o que mais tem pesado na sua saúde?" },
    familia: { emoji: "🏠", label: "Minha família e minha casa", titulo: "{nome}, o que mais tem acontecido na sua família?" },
    financas: { emoji: "💼", label: "Finanças e trabalho", titulo: "{nome}, o que mais acontece com o seu dinheiro?" }
  },

  dores: {
    saude: [
      { emoji: "🩺", label: "Uma doença que não melhora, já tentei de tudo", p: "fluxo", peso: 10 },
      { emoji: "📋", label: "Estou esperando um exame ou diagnóstico e tenho medo", p: "ezequias", peso: 9 },
      { emoji: "💔", label: "Alguém que eu amo está doente", p: "jairo", peso: 10 },
      { emoji: "🪫", label: "Dores e cansaço que roubam a minha alegria", p: "fluxo", peso: 8 },
      { emoji: "🌙", label: "Ansiedade e insônia que já afetam o meu corpo", p: "ezequias", peso: 8 }
    ],
    familia: [
      { emoji: "🚪", label: "Um filho ou alguém da família afastado (de casa ou de Deus)", p: "prodigo", peso: 10 },
      { emoji: "⚡", label: "Brigas e clima pesado dentro de casa", p: "jose", peso: 8 },
      { emoji: "🥀", label: "Mágoa ou briga com alguém da família", p: "jose", peso: 9 },
      { emoji: "🧊", label: "Meu casamento esfriou", p: "prodigo", peso: 8 }
    ],
    financas: [
      { emoji: "🧾", label: "Dívidas que não param de crescer", p: "viuva", peso: 10 },
      { emoji: "🕳️", label: "O dinheiro entra e some, nunca sobra", p: "viuva", peso: 8 },
      { emoji: "📉", label: "Estou sem emprego ou com trabalho instável", p: "neemias", peso: 9 },
      { emoji: "🧱", label: "Trabalho muito e não vejo a vida andar", p: "neemias", peso: 8 }
    ]
  },

  tempo: [
    { emoji: "⏳", label: "Faz poucas semanas", peso: 2 },
    { emoji: "📅", label: "Alguns meses", peso: 5 },
    { emoji: "🕰️", label: "Mais de um ano", peso: 8 },
    { emoji: "💔", label: "Já perdi a conta", peso: 10 }
  ],

  tentativas: {
    padrao: [
      { emoji: "🙏", label: "Orei sozinho(a), mas parece que não adianta" },
      { emoji: "⛪", label: "Pedi oração na igreja" },
      { emoji: "💪", label: "Tentei resolver com as minhas forças" },
      { emoji: "😶", label: "Ainda não fiz nada, não sei por onde começar" }
    ],
    saude: [
      { emoji: "💊", label: "Médicos e remédios, mas ainda não melhorou" },
      { emoji: "🙏", label: "Orei sozinho(a), mas parece que não adianta" },
      { emoji: "⛪", label: "Pedi oração na igreja" },
      { emoji: "😶", label: "Ainda não sei por onde começar" }
    ]
  },

  oracao: [
    { emoji: "😔", label: "Quase não consigo orar", peso: 10 },
    { emoji: "🤍", label: "Oro, mas sinto que falta algo", peso: 7 },
    { emoji: "📖", label: "Oro, mas não tenho constância", peso: 6 },
    { emoji: "🔥", label: "Oro todo dia e quero ir mais fundo", peso: 3 }
  ],

  personagens: {
    fluxo: {
      nome: "a mulher do fluxo de sangue",
      titulo: "A mulher do fluxo de sangue",
      img: "/assets/p/fluxo.jpg",
      historia: "Durante 12 anos ela sofreu com a mesma doença. Gastou tudo o que tinha com médicos e, em vez de melhorar, piorava. Até que pensou: “Se eu apenas tocar nas vestes de Jesus, ficarei curada.” E atravessou a multidão.",
      espelho: "o cansaço de quem já tentou de tudo e começou a perder a esperança",
      versiculo: "“Filha, a tua fé te salvou; vai-te em paz e fica livre do teu mal.”",
      ref: "Marcos 5:34",
      mensagem: "{nome}, assim como aquela mulher, você está cansada de tentar. Mas repare: ela não precisou de palavras bonitas. Ela só estendeu a mão. Jesus parou a multidão inteira por causa dela. E Ele chamou ela de filha. Hoje Ele vê você do mesmo jeito. Estenda a mão. Volte a conversar com Ele.",
      dia1: {
        titulo: "Estender a mão",
        reflexao: "Ela não esperou a dor passar para ir até Jesus. Foi com dor, com vergonha e com medo, e foi isso que bastou. Você também não precisa estar bem para orar.",
        oracao: "Senhor Jesus, eu estou cansado(a). Já tentei de tudo e a minha força acabou. Hoje eu estendo a minha mão até Ti, do jeito que eu estou. Toca no meu corpo, na minha mente e no meu coração. Me dá paz enquanto eu espero, e cuida de mim em cada detalhe. Eu creio que Tu me vês. Amém.",
        paraHoje: "Escreva num papel: “Jesus me vê.” Deixe perto da sua cama."
      }
    },
    ezequias: {
      nome: "o rei Ezequias",
      titulo: "O rei Ezequias",
      img: "/assets/p/ezequias.jpg",
      historia: "Ezequias recebeu a pior notícia da vida dele: estava muito doente. Ele virou o rosto para a parede e chorou diante de Deus. E antes mesmo de o profeta sair do palácio, Deus mandou uma resposta.",
      espelho: "o medo do que vai acontecer, que aperta o peito e rouba o sono",
      versiculo: "“Ouvi a tua oração e vi as tuas lágrimas; eis que eu te curarei.”",
      ref: "2 Reis 20:5",
      mensagem: "{nome}, Ezequias também teve medo. Ele também chorou sozinho, virado para a parede. E Deus disse: eu ouvi a tua oração, eu vi as tuas lágrimas. Nenhuma lágrima sua passou despercebida. Deus está ouvindo. Não pare de falar com Ele agora.",
      dia1: {
        titulo: "Deus vê as suas lágrimas",
        reflexao: "Ezequias não fingiu estar forte. Ele chorou diante de Deus. Orar com medo também é orar, e Deus responde a corações sinceros.",
        oracao: "Pai, Tu conheces o meu medo. Eu não sei o que vai acontecer, mas sei que Tu estás comigo. Eu entrego nas Tuas mãos o meu corpo, os exames, os médicos e cada resultado. Tira a ansiedade do meu peito e me dá descanso hoje à noite. Eu confio em Ti. Amém.",
        paraHoje: "Antes de dormir, leia em voz alta: “Ouvi a tua oração e vi as tuas lágrimas.”"
      }
    },
    jairo: {
      nome: "Jairo",
      titulo: "Jairo, o pai que pediu por alguém que amava",
      img: "/assets/p/jairo.jpg",
      historia: "A filha de Jairo estava morrendo. Ele se ajoelhou aos pés de Jesus e implorou por ela. No caminho, chegou a notícia que todo mundo teme. E Jesus olhou para Jairo e disse uma frase só.",
      espelho: "a dor de ver alguém que você ama sofrendo sem poder fazer nada",
      versiculo: "“Não temas, crê somente.”",
      ref: "Marcos 5:36",
      mensagem: "{nome}, quando é alguém que a gente ama, a dor é em dobro. Jairo sentiu isso. E no pior momento, Jesus disse: não temas, crê somente. Você não precisa carregar essa pessoa sozinho. Coloque ela nas mãos de Jesus, todos os dias.",
      dia1: {
        titulo: "Colocar quem eu amo nas mãos de Jesus",
        reflexao: "Jairo fez a única coisa que podia: levou o problema até Jesus. Interceder por alguém é um ato de amor que Deus honra.",
        oracao: "Senhor Jesus, eu coloco diante de Ti a vida de quem eu amo. Tu conheces o corpo, a dor e o medo dessa pessoa. Dá força a ela, dá sabedoria aos médicos e dá paz à nossa família. Tira o medo do meu coração e me ensina a crer. Amém.",
        paraHoje: "Mande uma mensagem para essa pessoa dizendo: “Estou orando por você hoje.”"
      }
    },
    prodigo: {
      nome: "o pai do filho pródigo",
      titulo: "O pai do filho pródigo",
      img: "/assets/p/prodigo.jpg",
      historia: "O filho foi embora, gastou tudo e esqueceu de casa. Mas o pai nunca parou de olhar para a estrada. E quando o filho voltou, ainda de longe, o pai correu, abraçou e beijou.",
      espelho: "a saudade de alguém que se afastou, e o medo de que essa pessoa nunca volte",
      versiculo: "“Vinha ele ainda longe, quando seu pai o avistou, e, compadecido dele, correndo, o abraçou, e beijou.”",
      ref: "Lucas 15:20",
      mensagem: "{nome}, aquele pai orava todo dia olhando para a estrada. Ele não desistiu. E Deus honrou a espera dele. Quem se afastou ainda pode voltar. Continue orando por essa pessoa. A sua oração é o caminho de volta.",
      dia1: {
        titulo: "Olhar para a estrada",
        reflexao: "O pai não forçou a volta do filho. Ele esperou, com o coração aberto. A oração mantém a porta de casa aberta para quem se afastou.",
        oracao: "Pai, eu coloco nas Tuas mãos quem se afastou da nossa casa e de Ti. Fala ao coração dessa pessoa onde eu não consigo chegar. Cura as feridas, quebra o orgulho e traz de volta. E enquanto isso, guarda o meu coração da amargura. Amém.",
        paraHoje: "Escreva o nome dessa pessoa e ore por ela, pelo nome, antes de dormir."
      }
    },
    jose: {
      nome: "José do Egito",
      titulo: "José do Egito",
      img: "/assets/p/jose.jpg",
      historia: "José foi traído pelos próprios irmãos e vendido como escravo. Anos depois, quando teve todo o poder para se vingar, chorou, abraçou cada um e perdoou. E a família foi restaurada.",
      espelho: "a mágoa dentro de casa, que vira briga, silêncio e peso no peito",
      versiculo: "“Vós, na verdade, intentastes o mal contra mim; porém Deus o tornou em bem.”",
      ref: "Gênesis 50:20",
      mensagem: "{nome}, José tinha todos os motivos para guardar mágoa. Mas ele escolheu deixar Deus transformar a dor em bem. A sua família também pode ser restaurada, e começa com você dobrando os joelhos. Deus sabe fazer o bem nascer até do que te feriu.",
      dia1: {
        titulo: "Deus transforma a dor em bem",
        reflexao: "José não fingiu que não doeu. Ele chorou. Mas não deixou a mágoa decidir o futuro da família. O perdão começou nele.",
        oracao: "Senhor, Tu conheces cada ferida da minha família. Eu não consigo mudar ninguém, mas entrego a minha casa nas Tuas mãos. Tira a mágoa do meu coração, acalma as brigas e traz paz para dentro do nosso lar. Faz o bem nascer do que nos feriu. Amém.",
        paraHoje: "Hoje, troque uma resposta dura por uma palavra calma dentro de casa."
      }
    },
    viuva: {
      nome: "a viúva do azeite",
      titulo: "A viúva do azeite",
      img: "/assets/p/viuva.jpg",
      historia: "Uma viúva tinha tantas dívidas que os credores queriam levar os filhos dela. Em casa só restava uma botija de azeite. Deus mandou pedir vasilhas emprestadas, e o azeite não parou de correr até a última.",
      espelho: "a sensação de que o dinheiro nunca dá, e o medo de não conseguir sair do buraco",
      versiculo: "“Vai, vende o azeite e paga a tua dívida; e, tu e teus filhos, vivei do resto.”",
      ref: "2 Reis 4:7",
      mensagem: "{nome}, aquela mulher achava que não tinha nada. Mas Deus começou com o pouco que estava na casa dela. Deus também conhece as suas contas e a sua aflição. Entregue o pouco que você tem nas mãos dele, e não pare de orar.",
      dia1: {
        titulo: "Deus começa com o pouco",
        reflexao: "Deus não pediu o que ela não tinha. Ele usou a botija que estava ali. Antes de pedir mais, entregue a Deus o pouco que você já tem.",
        oracao: "Pai, Tu conheces cada conta e cada dívida que tira o meu sono. Eu entrego nas Tuas mãos o pouco que eu tenho. Me dá sabedoria para cuidar do dinheiro, abre portas de trabalho e de provisão, e tira o desespero do meu coração. Eu confio no Teu cuidado. Amém.",
        paraHoje: "Escreva as suas contas num papel e ore sobre ele, entregando uma por uma a Deus."
      }
    },
    neemias: {
      nome: "Neemias",
      titulo: "Neemias",
      img: "/assets/p/neemias.jpg",
      historia: "Os muros de Jerusalém estavam em ruínas. Neemias chorou, orou por dias e depois começou a reconstruir, pedra por pedra, mesmo com gente zombando. Em 52 dias o muro ficou de pé.",
      espelho: "o esforço que parece não dar resultado, e a vontade de começar tudo de novo",
      versiculo: "“O Deus dos céus é que nos dará bom êxito.”",
      ref: "Neemias 2:20",
      mensagem: "{nome}, antes de levantar uma pedra, Neemias orou. Depois trabalhou com Deus ao lado dele. A sua vida também pode ser reconstruída, um dia de cada vez. Comece pela oração. Deus é quem dá o bom êxito.",
      dia1: {
        titulo: "Reconstruir pedra por pedra",
        reflexao: "Neemias não reconstruiu tudo num dia. Ele começou orando e depois colocou uma pedra de cada vez. Recomeços são feitos assim.",
        oracao: "Senhor, Tu vês o meu esforço e o meu cansaço. Abre as portas certas de trabalho e de sustento. Me dá ânimo para não desistir e sabedoria para cada decisão. Reconstrói o que caiu na minha vida, pedra por pedra. Amém.",
        paraHoje: "Escolha uma atitude pequena para fazer hoje pelo seu trabalho, e faça depois de orar."
      }
    }
  }
};
