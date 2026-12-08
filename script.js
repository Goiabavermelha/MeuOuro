
const messages = {

    sad: {
        emoji: "☁️",
        title: "Ei, meu amor. Vai ficar tudo bem.",
        text: `Eu queria poder estar aí agora para te abraçar bem forte e fazer o mundo ficar um pouquinho mais leve. Você não precisa fingir que está bem comigo, nem resolver tudo de uma vez. Pode descansar, chorar se precisar e respeitar seu tempo.

Só não esquece que você não está sozinha. Eu estou aqui, torcendo por você, cuidando de você do meu jeitinho e pronto para te ouvir. Um dia difícil não diminui a pessoa incrível que você é.`
    },

    miss: {
        emoji: "💌",
        title: "Também estou morrendo de saudade.",
        text: `Se eu pudesse, atravessava qualquer distância só para ficar pertinho de você agora. Queria seu abraço, seu cheirinho, sua voz e até aquelas pequenas coisas que talvez você nem perceba.

Enquanto a gente não se encontra, guarda isso: tem alguém aqui pensando em você, contando os momentos para te ver e desejando que pudesse te dar um beijo agora. Esse alguém sou eu.`
    },

    happy: {
        emoji: "☀️",
        title: "Sua felicidade é contagiante.",
        text: `Eu amo saber que você está feliz! Queria estar aí para ver seu sorriso de pertinho, comemorar com você e deixar esse momento ainda mais especial.

Nunca diminua sua alegria, meu amor. Você merece dias leves, conquistas bonitas e muitos motivos para sorrir. E eu quero estar ao seu lado em muitos deles.`
    },

    insecure: {
        emoji: "🫶",
        title: "Quero que você se enxergue com meus olhos.",
        text: `Eu sei que às vezes a insegurança tenta fazer você esquecer o quanto é especial. Mas queria que, por um instante, você pudesse se enxergar como eu te enxergo.

Eu vejo uma garota linda, única, cheia de detalhes que me encantam. Você não precisa ser perfeita, nem se comparar com ninguém. Gosto de você sendo você, inclusive nos dias em que você mesma tem dificuldade de perceber o seu valor.`
    },

    angry: {
        emoji: "🌧️",
        title: "Respira, meu bem.",
        text: `Se alguma coisa te irritou, não precisa guardar tudo aí dentro. Quero entender o que aconteceu e ouvir o que você tem para dizer, sem diminuir o que você sente.

Vamos com calma, cada coisa no seu tempo. Mesmo quando o dia não está fácil, meu carinho por você continua aqui. Quando quiser conversar, estou pronto para te escutar.`
    },

    love: {
        emoji: "💗",
        title: "Tenho carinho infinito para te dar.",
        text: `Imagina que estou aí agora, te puxando para um abraço demorado, fazendo carinho no seu cabelo e enchendo seu rosto de beijinhos.

Queria que você nunca duvidasse do quanto é amada. Você é uma parte muito bonita da minha vida, e eu adoro ter você comigo. Se essa mensagem pudesse virar abraço, eu te apertaria bem forte.`
    }

};


// ELEMENTOS DO SITE

const grid = document.getElementById("moodGrid");

const letter = document.getElementById("letter");


// ABRIR MENSAGEM

function openMessage(mood) {

    const message = messages[mood];

    if (!message) return;

    document.getElementById("letterEmoji").textContent =
        message.emoji;

    document.getElementById("letterTitle").textContent =
        message.title;

    document.getElementById("letterText").textContent =
        message.text;


    grid.classList.add("hidden");

    document.querySelector(".panel-heading")
        .classList.add("hidden");

    document.querySelector(".hint")
        .classList.add("hidden");

    letter.classList.remove("hidden");

    createHearts(7);

}


// VOLTAR PARA OS BOTÕES

function showChoices() {

    letter.classList.add("hidden");

    grid.classList.remove("hidden");

    document.querySelector(".panel-heading")
        .classList.remove("hidden");

    document.querySelector(".hint")
        .classList.remove("hidden");

}


// ANIMAÇÃO DE CORAÇÕES

function createHearts(amount = 5) {

    const symbols = ["♥", "♡", "✦"];

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("span");

        heart.className = "heart-particle";

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left =
            `${8 + Math.random() * 84}%`;

        heart.style.fontSize =
            `${14 + Math.random() * 17}px`;

        heart.style.animationDuration =
            `${2.8 + Math.random() * 1.8}s`;

        document.body.appendChild(heart);

        heart.addEventListener(
            "animationend",
            () => heart.remove(),
            { once: true }
        );

    }

}


// IDENTIFICAR CLIQUE NOS BOTÕES

grid.addEventListener("click", (event) => {

    const button = event.target.closest("[data-mood]");

    if (button) {

        openMessage(button.dataset.mood);

    }

});


// BOTÃO DE VOLTAR

document.getElementById("backButton")
    .addEventListener("click", showChoices);


// SURPRESA ESPECIAL

const modal = document.getElementById("surpriseModal");

document.getElementById("surpriseButton")
    .addEventListener("click", () => {

        modal.classList.remove("hidden");

        createHearts(14);

    });


// FECHAR SURPRESA

function closeSurprise() {

    modal.classList.add("hidden");

}

document.getElementById("closeModal")
    .addEventListener("click", closeSurprise);

modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        closeSurprise();

    }

});


// FECHAR COM ESC

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeSurprise();

    }

});
