// =========================
// Elements
// =========================

const giftBtn = document.getElementById("giftBtn");
const surprise = document.getElementById("surprise");
const celebration = document.getElementById("celebration");
const music = document.getElementById("music");
const celebrateBtn = document.getElementById("celebrateBtn");

// =========================
// Open Surprise
// =========================

giftBtn.addEventListener("click", () => {

    document.querySelector(".container").style.display = "none";

    surprise.style.display = "flex";

    createHearts();

    createSparkles();

    playMusic();

});

// =========================
// Celebrate Button
// =========================

celebrateBtn.addEventListener("click", () => {

    surprise.style.display = "none";

    celebration.style.display = "flex";

    createConfetti();

    createBalloons();

});

// =========================
// Music
// =========================

function playMusic(){

    if(music){

        music.play().catch(()=>{});

    }

}

// =========================
// Hearts
// =========================

function createHearts(){

    const container = document.querySelector(".hearts");

    setInterval(()=>{

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = ["💖","💕","💗","💞","❤️"][Math.floor(Math.random()*5)];

        heart.style.left = Math.random()*100+"%";

        heart.style.animationDuration = 4+Math.random()*5+"s";

        heart.style.fontSize = 20+Math.random()*20+"px";

        container.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },9000);

    },300);

}

// =========================
// Sparkles
// =========================

function createSparkles(){

    const container=document.querySelector(".sparkles");

    setInterval(()=>{

        const star=document.createElement("div");

        star.className="sparkle";

        star.style.left=Math.random()*100+"%";

        star.style.top=Math.random()*100+"%";

        container.appendChild(star);

        setTimeout(()=>{

            star.remove();

        },2000);

    },250);

}

// =========================
// Balloons
// =========================

function createBalloons() {

    const container = document.getElementById("balloons");

    const colors = [
        "#ff4fa3",
        "#ff6ec7",
        "#8b5cf6",
        "#60a5fa",
        "#fbbf24",
        "#34d399"
    ];

    for (let i = 0; i < 25; i++) {

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.style.left = Math.random() * 100 + "%";

        balloon.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        balloon.style.animationDuration =
            (6 + Math.random() * 5) + "s";

        balloon.style.animationDelay =
            Math.random() * 2 + "s";

        container.appendChild(balloon);

        setTimeout(() => {
            balloon.remove();
        }, 12000);

    }

}

// =========================
// Confetti
// =========================

function createConfetti() {

    const container = document.getElementById("confetti");

    const colors = [
        "#ff4fa3",
        "#ffcf33",
        "#60a5fa",
        "#34d399",
        "#8b5cf6",
        "#ffffff"
    ];

    for (let i = 0; i < 180; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "%";

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        confetti.style.animationDelay =
            Math.random() + "s";

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 7000);

    }

}

// =========================
// Secret Surprise ❤️
// =========================

let tapCount = 0;

document.body.addEventListener("click", () => {

    tapCount++;

    if (tapCount === 7) {

        const msg = document.createElement("div");

        msg.innerHTML =
            "💖 You found the secret! 💖<br>Happy Birthday Roshni! 🌸";

        msg.style.position = "fixed";
        msg.style.top = "50%";
        msg.style.left = "50%";
        msg.style.transform = "translate(-50%,-50%)";
        msg.style.padding = "25px";
        msg.style.background = "rgba(255,255,255,.95)";
        msg.style.color = "#ff4fa3";
        msg.style.borderRadius = "20px";
        msg.style.fontSize = "22px";
        msg.style.textAlign = "center";
        msg.style.boxShadow = "0 10px 30px rgba(0,0,0,.2)";
        msg.style.zIndex = "9999";

        document.body.appendChild(msg);

        createConfetti();

        setTimeout(() => {
            msg.remove();
        }, 5000);

    }

});

// =========================
// Welcome Animation
// =========================

window.addEventListener("load", () => {

    document.querySelector(".container").classList.add("glow");

});