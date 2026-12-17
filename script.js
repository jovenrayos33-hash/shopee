
// GET ELEMENTS
const card = document.getElementById("flipCard");
const cardContainer = document.getElementById("cardContainer");
const replayBtn = document.getElementById("replayBtn");

const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

// CONFETTI CANVAS
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let particles = [];
let confettiRunning = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// FLIP CARD


function openCard() {
    if (card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    const letter = card.querySelector(".card-back");

    if (letter) {
        requestAnimationFrame(() => {
            letter.scrollTop = 0;
        });
    }

    floatingHearts();
    celebrate();
}




function closeCard() {
    card.classList.remove("flipped");
}

cardContainer.addEventListener("click", openCard);
replayBtn.addEventListener("click", closeCard);

// BACKGROUND MUSIC
musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "Ⅱ Pause Music";
        } catch (error) {
            musicBtn.textContent = "Music unavailable";
        }
    } else {
        music.pause();
        musicBtn.textContent = "▶ Play Birthday Music";
    }
});

music.addEventListener("ended", () => {
    musicBtn.textContent = "▶ Play Birthday Music";
});

// CONFETTI
function celebrate() {
    particles = [];

    const colors = [
        "#d8a6ff",
        "#ffb8e8",
        "#ffffff",
        "#bba0ff",
        "#f8d68a"
    ];

    for (let i = 0; i < 180; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: -Math.random() * canvas.height,
            size: Math.random() * 8 + 3,
            speed: Math.random() * 4 + 2,
            angle: Math.random() * 6,
            rotation: Math.random() * 0.2,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    if (!confettiRunning) {
        confettiRunning = true;
        animateConfetti();
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
        p.y += p.speed;
        p.x += Math.sin(p.angle) * 2;
        p.angle += p.rotation;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2,
                     p.size, p.size * 0.7);
        ctx.restore();
    });

    particles = particles.filter(p => p.y < canvas.height + 20);

    if (particles.length > 0) {
        requestAnimationFrame(animateConfetti);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiRunning = false;
    }
}

// PHOTO GALLERY LIGHTBOX
document.querySelectorAll(".gallery img").forEach((photo) => {
    photo.addEventListener("click", () => {
        const overlay = document.createElement("div");

        overlay.style.cssText = `
            position:fixed;
            inset:0;
            z-index:200;
            background:rgba(10,5,25,.95);
            display:flex;
            align-items:center;
            justify-content:center;
            padding:20px;
            cursor:pointer;
        `;

        const enlarged = document.createElement("img");
        enlarged.src = photo.src;
        enlarged.alt = photo.alt;

        enlarged.style.cssText = `
            max-width:95%;
            max-height:85vh;
            object-fit:contain;
            border:3px solid #dcb3ff;
            border-radius:15px;
        `;

        overlay.appendChild(enlarged);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => overlay.remove());
    });
});

// CREATE LITTLE FLOATING STARS
const stars = document.getElementById("stars");

for (let i = 0; i < 25; i++) {
    const star = document.createElement("span");

    star.textContent = "✦";
    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.color = "#f1d5ff";
    star.style.opacity = Math.random() * 0.7 + 0.2;
    star.style.fontSize = Math.random() * 12 + 8 + "px";

    stars.appendChild(star);
}

function floatingHearts() {
    const hearts = ["💗", "💕", "💖", "💘", "❤️"];

    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = hearts[
            Math.floor(Math.random() * hearts.length)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDelay = Math.random() * 2 + "s";
        heart.style.fontSize = (18 + Math.random() * 25) + "px";

        document.body.appendChild(heart);

        heart.addEventListener("animationend", () => {
            heart.remove();
        });
    }
}

function floatingHearts() {
    const hearts = ["💗", "💕", "💖", "💘", "❤️"];

    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDelay = Math.random() * 2 + "s";
        heart.style.fontSize = (18 + Math.random() * 25) + "px";

        document.body.appendChild(heart);

        heart.addEventListener("animationend", () => {
            heart.remove();
        });
    }
}
