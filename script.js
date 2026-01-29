// Vetor de perguntas
let perguntas = [
    {
        texto: "Qual linguagem é usada para manipular o DOM?",
        alternativas: ["HTML", "CSS", "JavaScript", "Python"],
        correta: 2
    },
    {
        texto: "Qual o dobro de 24?",
        alternativas: ["48", "36", "58", "46"],
        correta: 0
    },
    {
        texto: "Qual país possui o maior número de habitantes no mundo?",
        alternativas: ["China","Russia","india","Estados Unidos"],
        correta: 2
    },
    {
        texto:"Qual é o maior oceano do planeta?",
        alternativas: ["Atlântico ","Índico", "Ártico" ,"Pacífico"],
        correta: 3
    },
    { 
    texto: "Qual é o maior país do mundo em extensão territorial?",
    alternativas:["China", "Estados Unidos","Canadá", "Rússia"],
    correta: 3



    },
    {
        texto:"Quantos lados tem um hexágono?",
        alternativas:["5","6","7","8"],
        correta: 1
    },
    {
        texto:"Qual a moeda oficial do Brasil?",
        alternativas:["Dólar", "Euro", "Peso", "Real"],
        correta:3
    },



    
      
    
];

let indicePergunta = 0;
let pontuacao = 0;

// Exibe a pergunta atual
function exibirPergunta() {
    let perguntaAtual = perguntas[indicePergunta];
    document.getElementById("pergunta").innerText = perguntaAtual.texto;

    let form = document.getElementById("formRespostas");
    form.innerHTML = "";

    perguntaAtual.alternativas.forEach((alt, index) => {
        form.innerHTML += `
            <input type="radio" name="resposta" value="${index}">
            ${alt}<br>
        `;
    });
}

// Valida a resposta
function validarResposta() {
    let respostaSelecionada =
        document.querySelector('input[name="resposta"]:checked');

    if (!respostaSelecionada) return false;

    if (parseInt(respostaSelecionada.value) === perguntas[indicePergunta].correta) {
        pontuacao++;
    }
    return true;
}

// Controla o fluxo do quiz
function proximaPergunta() {
    if (!validarResposta()) {
        alert("Selecione uma resposta!");
        return;
    }

    indicePergunta++;

    if (indicePergunta < perguntas.length) {
        exibirPergunta();
    } else {
        exibirResultado();
    }
}

// Exibe resultado final
function exibirResultado() {
    document.querySelector(".quiz-container").innerHTML = `
        <h2>Quiz Finalizado!</h2>
        <p>Sua pontuação: ${pontuacao} de ${perguntas.length}</p>
        <p>${pontuacao >= perguntas.length / 2 ? "Bom desempenho!" : "Continue estudando!"}</p>
    `;
}

// Inicialização
exibirPergunta();
