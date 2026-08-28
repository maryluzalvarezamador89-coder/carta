const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const mainScreen = document.getElementById("mainScreen");
const letterScreen = document.getElementById("letterScreen");
const finalScreen = document.getElementById("finalScreen");

const closeLetter = document.getElementById("closeLetter");


// ==========================================
// BOTÓN "NO"
// ==========================================

const noMessages = [
    "¿Segura? 🥺",
    "Piénsalo otra vez 🙈",
    "No me hagas esto 😭",
    "¿De verdad? 🥹",
    "Mira que el Sí está ahí 👀",
    "Inténtalo otra vez 😂",
    "Ese botón no funciona 😌",
    "Creo que quisiste decir SÍ ❤️"
];

let noCounter = 0;


function moveNoButton() {

    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - buttonWidth - 20;
    const maxY = window.innerHeight - buttonHeight - 20;

    const randomX = Math.max(
        10,
        Math.random() * maxX
    );

    const randomY = Math.max(
        10,
        Math.random() * maxY
    );


    noBtn.style.position = "fixed";

    noBtn.style.left = randomX + "px";

    noBtn.style.top = randomY + "px";

    noBtn.style.zIndex = "999";

    noBtn.textContent =
        noMessages[
            noCounter % noMessages.length
        ];

    noCounter++;
}


// Para computador
noBtn.addEventListener(
    "mouseenter",
    moveNoButton
);


// Para celular
noBtn.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        moveNoButton();
    }
);


// También por si consigue hacer clic
noBtn.addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        moveNoButton();
    }
);


// ==========================================
// BOTÓN "SÍ"
// ==========================================

yesBtn.addEventListener(
    "click",
    function() {

        mainScreen.style.display = "none";

        letterScreen.classList.add("show");

        createHeartExplosion();
    }
);


// ==========================================
// BOTÓN DE LA CARTA
// ==========================================

closeLetter.addEventListener(
    "click",
    function() {

        letterScreen.classList.remove("show");

        finalScreen.classList.add("show");

        createHeartExplosion();
    }
);


// ==========================================
// CORAZONES DE FONDO
// ==========================================

function createBackgroundHearts() {

    const container =
        document.querySelector(".hearts");

    for (let i = 0; i < 25; i++) {

        const heart =
            document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "♥";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            (10 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        heart.style.animationDelay =
            Math.random() * 8 + "s";

        container.appendChild(heart);
    }
}


// ==========================================
// EXPLOSIÓN DE CORAZONES
// ==========================================

function createHeartExplosion() {

    const symbols = ["♥", "♡", "💕", "💗"];

    for (let i = 0; i < 35; i++) {

        const heart =
            document.createElement("div");

        heart.innerHTML =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];

        heart.style.position = "fixed";

        heart.style.left = "50%";

        heart.style.top = "50%";

        heart.style.zIndex = "1000";

        heart.style.pointerEvents = "none";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.color = "#ff6f95";

        document.body.appendChild(heart);


        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            150 + Math.random() * 350;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;


        heart.animate(

            [
                {
                    transform:
                        "translate(-50%, -50%) scale(0)",
                    opacity: 1
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        ) scale(1.3)`,
                    opacity: 0
                }
            ],

            {
                duration:
                    1000 + Math.random() * 1000,

                easing: "cubic-bezier(.17,.67,.83,.67)"
            }
        );


        setTimeout(
            () => heart.remove(),
            2200
        );
    }
}


// Iniciar corazones
createBackgroundHearts();
