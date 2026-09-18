/* ==============================
   PERSONALISATION
   ============================== */

const CONFIG = {
    name: "7bibti",
    secret: "20122024"
};


/* ==============================
   RASSA2EL
   ============================== */

const letters = [
    [
        "Mli tw7chini",

        `Ila chi nhar tw7chtini...

Tal3i chofi sma ❤️

W fkri belli wa5a b3ad,
kayen kyn ana fi 9lbk o kyn fi 3a9lk
knb9a knfker fik
o knfra7 
o ghdu nb9a  hyati kmla m3ak
o ghdi yjii nhar li nha9o fih 7lm dylna 
o ntjm3o o mtb9ach dik masafa 
o t9dri db fima twa7chtini soni lya 
ghdu tl9yni dima kntsnak.

W kanbghik bzaf ❤️`
    ],

    [
        "Mli tkouni m9el9a",

        `Ila knti m9el9a daba,
khdi nafas 3mi9
o mtfkrich joj marat
ji 3awdi lya ach m9l9k o ach bk .

7iit nti mchi bo7dk
o m3mrk ghdi tkoni bo7dk .

W ana hna dima,
f lfar7 9bel l7ozn,
w f l ayam zwina
w 7ta l ayam lkhaiba.

Dima 3ndk wa7d kay7bek ❤️`
    ],

    [
        "Mli t7taji dahki ",

        `dahkt zwina a hbubti 😂❤️

Khassek dahki  daba.

tfkri dakchi zwin bintna 
li  kidahk btb3t l7al 
3ad li ki5lik tbtasmi blama t7si...

W ila ma khdemch hadchi,

Tsawri wjhi
ana kan7awel nd7kek
b ay tari9a 😂❤️`
    ],

    [
        "Mli tchkki wach kanbghik",

        `Ila chi nhar dkhol lik chak
w glti:

"Wach bssa7 kaybghini?"

Ljweb howa:

AH.

W nti hya hyati o kolchi 3ndi fk mjmo3 ,
fina ktkon bya chi haja knji 3adk nti,

7iit nti hya rooh o mlja2 dyli fi hd dnya .

nti li m3awda ga3 li mhtaj o n9sni fi hd dnya ,
w nhar 3la nhar knziid nbghiik ktr mn li 9blo  ❤️`
    ],

    [
        "Nhar 3id miladk",

        `3id milad sa3id lazian wa7da ❤️🎂

Lyoum howa nhar li tzaditi fih,

Walakin bnisba lia
7ta ana kan7ess brassi rab7
7it dkhlti l7yati.

Kntmna had l3am jdid
yjib lik kol 7aja zwina
li katstahliha o ktmnayha .

W tb9a d7ka dyalk
dima m3amra had lwjha zwin 
o l3winaat li knmouut 3lihom ❤️✨`
    ]
];


/* ==============================
   QUIZ
   ============================== */

const questions = [
    {
        q: "Chkon m7doud aktar f had l3ala9a?",
        a: [
            "Ana 😎",
            "Nti ❤️",
            "Bjoujna 😂"
        ],
        correct: 2
    },

    {
        q: "Chno khasna njm3o aktar?",
        a: [
            "Lmachakil 😂",
            "Dkriyat zwina 📸",
            "Lwatay9 😭"
        ],
        correct: 1
    },

    {
        q: "Chno aktar 7aja kat3jbni fik?",
        a: [
            "D7ktk",
            "9elbk",
            "Kolchi fik ❤️"
        ],
        correct: 2
    }
];


let qIndex = 0;
let score = 0;


/* ==============================
   NAME
   ============================== */

document.addEventListener("DOMContentLoaded", function () {

    const nameElement = document.getElementById("name");

    if (nameElement) {
        nameElement.textContent = CONFIG.name;
    }

    const secretInput = document.getElementById("secretInput");

    if (secretInput) {

        secretInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                checkPassword();
            }

        });

    }

    floatingHearts();

});


/* ==============================
   NAVIGATION
   ============================== */

function goTo(id) {

    document.querySelectorAll(".screen").forEach(function (screen) {
        screen.classList.remove("active");
    });

    const target = document.getElementById(id);

    if (target) {
        target.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (id === "quiz") {
        renderQuiz();
    }
}


/* ==============================
   PASSWORD
   ============================== */

function checkPassword() {

    const input = document.getElementById("secretInput");
    const error = document.getElementById("passwordError");

    if (!input || !error) {
        return;
    }

    const value = input.value.trim();

    if (value === CONFIG.secret) {

        error.textContent = "";

        goTo("story");

    } else {

        error.textContent =
            "Hadi machi hiya 😂 jerri tarikh s7i7 ❤️";
    }
}


/* ==============================
   LETTERS
   ============================== */

function openLetter(index) {

    const title = document.getElementById("letterTitle");
    const text = document.getElementById("letterText");
    const modal = document.getElementById("letterModal");

    if (!title || !text || !modal) {
        return;
    }

    title.textContent = letters[index][0];
    text.textContent = letters[index][1];

    modal.classList.add("show");
}


function closeLetter(event) {

    const modal = document.getElementById("letterModal");

    if (!modal) {
        return;
    }

    if (
        !event ||
        event.target === modal ||
        event.target.classList.contains("close")
    ) {

        modal.classList.remove("show");
    }
}


/* ==============================
   MUSIC
   ============================== */

function toggleMusic() {

    const audio = document.getElementById("audio");

    if (!audio) {
        return;
    }

    if (audio.paused) {

        audio.play().catch(function () {

            alert(
                "7ett lghniya dyalk f dossier w smiha music.mp3 ❤️"
            );

        });

    } else {

        audio.pause();
    }
}


/* ==============================
   QUIZ
   ============================== */

function renderQuiz() {

    const box = document.getElementById("quizBox");

    if (!box) {
        return;
    }

    if (qIndex >= questions.length) {

        box.innerHTML = `
            <div class="icon">
                🎉
            </div>

            <h3>
                Jbti ${score}/${questions.length}!
            </h3>

            <p class="soft">
                Walakin bssa7...
                a7san natija hiya
                ch7al kanbghik ❤️
            </p>

            <button
                class="primary"
                onclick="goTo('final')">

                Chofi l mofaja2a 🎂

            </button>
        `;

        return;
    }

    const question = questions[qIndex];

    box.innerHTML = `
        <div class="quiz-question">
            ${qIndex + 1}. ${question.q}
        </div>

        <div class="quiz-options">

            ${question.a.map(function (answer, index) {

                return `
                    <button
                        class="quiz-option"
                        onclick="answer(${index})">

                        ${answer}

                    </button>
                `;

            }).join("")}

        </div>
    `;
}


function answer(index) {

    if (index === questions[qIndex].correct) {
        score++;
    }

    qIndex++;

    renderQuiz();
}


/* ==============================
   FINAL SURPRISE
   ============================== */

function surprise() {

    const modal = document.getElementById("surpriseModal");

    if (!modal) {
        return;
    }

    modal.classList.add("show");

    confetti();
}


function closeSurprise(event) {

    const modal = document.getElementById("surpriseModal");

    if (!modal) {
        return;
    }

    if (
        !event ||
        event.target === modal ||
        event.target.classList.contains("close")
    ) {

        modal.classList.remove("show");
    }
}


/* ==============================
   CONFETTI
   ============================== */

function confetti() {

    const emojis = [
        "❤️",
        "✨",
        "💖",
        "🎉",
        "🌸"
    ];

    for (let i = 0; i < 70; i++) {

        const element = document.createElement("div");

        element.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        element.style.position = "fixed";
        element.style.left =
            Math.random() * 100 + "vw";

        element.style.top = "-30px";
        element.style.zIndex = "20";

        element.style.fontSize =
            12 + Math.random() * 22 + "px";

        element.style.pointerEvents = "none";

        element.style.transition =
            "transform 3s linear, opacity 3s";

        document.body.appendChild(element);

        requestAnimationFrame(function () {

            element.style.transform =
                `translateY(${110 + Math.random() * 90}vh)
                 rotate(${Math.random() * 720 - 360}deg)`;

            element.style.opacity = "0";

        });

        setTimeout(function () {
            element.remove();
        }, 3200);
    }
}


/* ==============================
   FLOATING HEARTS
   ============================== */

function floatingHearts() {

    const container = document.getElementById("hearts");

    if (!container) {
        return;
    }

    setInterval(function () {

        const heart = document.createElement("span");

        heart.textContent =
            ["❤", "♡", "✦"][
                Math.floor(Math.random() * 3)
            ];

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.fontSize =
            10 + Math.random() * 22 + "px";

        heart.style.opacity =
            0.2 + Math.random() * 0.5;

        heart.style.pointerEvents = "none";

        heart.style.transition =
            "transform 8s linear, opacity 8s";

        container.appendChild(heart);

        requestAnimationFrame(function () {

            heart.style.transform =
                `translateY(-${110 + Math.random() * 60}vh)
                 rotate(${Math.random() * 300}deg)`;

            heart.style.opacity = "0";

        });

        setTimeout(function () {
            heart.remove();
        }, 8200);

    }, 650);
}
