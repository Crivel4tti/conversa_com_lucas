export const scenes = [
    { // Cena 1
        id: 1,
        lucas_dialogue: "Oi… faz tempo que a gente não conversa. Tô meio estranho, eu sei…",
        image: 'lucas_neutro.png',
        options: [
            { text: "Senti sua falta, queria saber como você está de verdade.", score: 2 },
            { text: "Ué, sumiu por quê? Brigou com todo mundo?", score: -1 },
            { text: "Você anda ocupado? Achei que era correria.", score: 0 },
            { text: "Não precisa falar se não quiser, só quero estar aqui.", score: 2 }
        ]
    },
    { // Cena 2
        id: 2,
        lucas_dialogue: "É que tem dias que nem levantar da cama faz sentido... Não sei o que tá acontecendo comigo.",
        image: 'lucas_triste.png',
        options: [
            { text: "Você já pensou em procurar ajuda profissional?", score: 2 },
            { text: "Todo mundo tem dias ruins, isso passa.", score: -1 },
            { text: "O que exatamente está te deixando assim?", score: 2 },
            { text: "Cara, não sei lidar com isso.", score: 0 }
        ]
    },
    { // Cena 3
        id: 3,
        lucas_dialogue: "Minha mãe acha que é frescura. Nem falo mais nada em casa.",
        image: 'lucas_triste.png',
        options: [
            { text: "Sinto muito que você esteja passando por isso sem apoio.", score: 2 },
            { text: "Talvez ela tenha razão, tenta se distrair.", score: -1 },
            { text: "Você quer me contar o que você já tentou pra se sentir melhor?", score: 2 },
            { text: "Você precisa se impor mais.", score: 0 }
        ]
    },
    { // Cena 4
        id: 4,
        lucas_dialogue: "Não tenho vontade de fazer nada, nem as coisas que eu gostava…",
        image: 'lucas_cansado.png',
        options: [
            { text: "Pode ser um sintoma de depressão, você já leu sobre isso?", score: 2 },
            { text: "Você tá só cansado, dorme que melhora.", score: -1 },
            { text: "Vamos fazer algo leve juntos, só pra sair um pouco da rotina?", score: 2 },
            { text: "Se continuar assim, vai se ferrar na faculdade.", score: -1 }
        ]
    },
    { // Cena 5
        id: 5,
        lucas_dialogue: "Às vezes acho que não faço falta pra ninguém.",
        image: 'lucas_triste.png',
        options: [
            { text: "Você é importante pra mim, e pra muita gente.", score: 2 },
            { text: "Ah, para com isso.", score: -1 },
            { text: "O que faz você sentir isso?", score: 2 },
            { text: "Você tá dizendo isso pra chamar atenção?", score: -1 }
        ]
    },
    { // Cena 6
        id: 6,
        lucas_dialogue: "Já pensei em procurar psicólogo, mas tenho vergonha…",
        image: 'lucas_ansioso.png',
        options: [
            { text: "Muita gente sente isso, mas terapia pode ajudar muito.", score: 2 },
            { text: "Psicólogo é só pra quem tá louco.", score: -1 },
            { text: "Eu posso te ajudar a encontrar alguém.", score: 2 },
            { text: "Nem sei se isso funciona mesmo.", score: -1 }
        ]
    },
    { // Cena 7
        id: 7,
        lucas_dialogue: "Meu coração tá acelerado… não consigo pensar direito…",
        image: 'lucas_ansioso.png',
        options: [
            { text: "Vamos respirar juntos, inspira devagar comigo.", score: 2 },
            { text: "Relaxa! Isso é só coisa da sua cabeça.", score: -1 },
            { text: "Quer que eu fique com você até passar?", score: 2 },
            { text: "Você sempre faz drama.", score: -1 }
        ]
    },
    { // Cena 8
        id: 8,
        lucas_dialogue: "Acho que queria tentar melhorar… mas não sei como.",
        image: 'lucas_pensativo.png',
        options: [
            { text: "Podemos criar juntos um plano pra pequenos passos.", score: 2 },
            { text: "Você precisa mudar de uma vez.", score: -1 },
            { text: "Quer que eu vá com você na consulta?", score: 2 },
            { text: "Você que lute.", score: -1 }
        ]
    },
    { // Cena 9
        id: 9,
        lucas_dialogue: "Ontem consegui sair pra caminhar um pouco…",
        image: 'lucas_melhora.png',
        options: [
            { text: "Que ótimo! Pequenas vitórias contam muito.", score: 2 },
            { text: "Ué, então nem tava tão mal assim…", score: -1 },
            { text: "Me conta como foi?", score: 2 },
            { text: "Legal. Mas ainda falta bastante.", score: 0 }
        ]
    },
    { // Cena 10
        id: 10,
        lucas_dialogue: "Obrigado por ter insistido… Sinto que tô saindo de um túnel.",
        image: 'lucas_esperanca.png',
        options: [
            { text: "Tô muito feliz por você estar melhor.", score: 2 },
            { text: "Nem parece mais aquele Lucas lá do início.", score: 0 },
            { text: "Lembre-se que tô aqui sempre, mesmo nos dias ruins.", score: 2 },
            { text: "Agora você volta ao normal, né?", score: -1 }
        ]
    }
];

