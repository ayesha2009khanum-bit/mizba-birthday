
/* CREATE FLOATING SPARKLES */

const sparkleContainer = document.getElementById("sparkles");

function createSparkle() {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";
    sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";

    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.fontSize = (10 + Math.random() * 15) + "px";
    sparkle.style.animationDuration = (4 + Math.random() * 5) + "s";

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 9000);
}

setInterval(createSparkle, 300);


/* MOVE BETWEEN SCENES */

function nextScene(number) {
    const scenes = document.querySelectorAll(".scene");

    scenes.forEach(scene => {
        scene.classList.remove("active");
    });

    document.getElementById("scene" + number)
        .classList.add("active");

    window.scrollTo(0, 0);

    if (number === 5) {
        startFinale();
    }
}


/* OPEN THE GIFT */

let giftOpened = false;

function openGift() {
    if (giftOpened) return;

    giftOpened = true;

    const gift = document.getElementById("gift");

    gift.classList.add("opened");

    document.getElementById("giftHint").textContent =
        "Surprise! A little happiness, just for you! 💖";

    setTimeout(() => {
        document.getElementById("giftNext")
            .classList.remove("hidden");
    }, 1000);

    launchConfetti();
}


/* MAKE A WISH */

let wishMade = false;

function makeWish() {
    if (wishMade) return;

    wishMade = true;

    document.getElementById("flame").textContent = "✨";

    document.getElementById("cakeMessage").textContent =
        "May all your beautiful wishes find their way to reality! 💗";

    document.getElementById("wishButton")
        .classList.add("hidden");

    document.getElementById("finalButton")
        .classList.remove("hidden");

    launchConfetti();
}


/* CONFETTI CELEBRATION */

function launchConfetti() {
    const symbols = ["✦", "✧", "♥", "✿", "❀", "✨"];

    for (let i = 0; i < 55; i++) {
        const particle = document.createElement("span");

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.position = "fixed";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = "-30px";
        particle.style.zIndex = "20";
        particle.style.pointerEvents = "none";
        particle.style.fontSize = (12 + Math.random() * 20) + "px";
        particle.style.color = Math.random() > 0.5
            ? "#ffd4e2" : "#f7d59e";

        document.body.appendChild(particle);

        const duration = 2000 + Math.random() * 2500;

        particle.animate([
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },
            {
                transform:
                    `translateY(${window.innerHeight + 100}px) rotate(720deg)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "ease-in",
            fill: "forwards"
        });

        setTimeout(() => particle.remove(), duration);
    }
}


/* CINEMATIC FINALE */

function startFinale() {
    launchConfetti();

    setTimeout(() => {
        launchConfetti();
    }, 1800);

    setTimeout(() => {
        launchConfetti();
    }, 3800);
}


/* RESTART EXPERIENCE */

function restartWebsite() {
    giftOpened = false;
    wishMade = false;

    document.getElementById("gift").classList.remove("opened");

    document.getElementById("giftHint").textContent =
        "Tap the gift to open your surprise ✨";

    document.getElementById("giftNext").classList.add("hidden");

    document.getElementById("flame").textContent = "🔥";

    document.getElementById("cakeMessage").textContent =
        "A special birthday wish is waiting for you.";

    document.getElementById("wishButton").classList.remove("hidden");

    document.getElementById("finalButton").classList.add("hidden");

    nextScene(1);
}
