const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.querySelector(".envelope");
const birthdayPage = document.getElementById("birthdayPage");
const backgroundMusic = document.getElementById("backgroundMusic");

// Open the main envelope
document.getElementById("openEnvelope").addEventListener("click", () => {
    envelope.classList.add("open");

    setTimeout(() => {
        envelopeScreen.classList.add("hide");
        birthdayPage.classList.add("show");

        backgroundMusic.play().then(() => {
            musicButton.textContent = "♫ Music On";
        }).catch(() => {
            musicButton.textContent = "♫ Music Off";
        });
    }, 1000);
});

// Music control
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", () => {
    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicButton.textContent = "♫ Music On";
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "♫ Music Off";
    }
});

// Animated love heart
const loveHeart = document.getElementById("loveHeart");

for (let i = 0; i < 400; i++) {
    const t = Math.PI * 2 * (i / 400);

    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t) - Math.cos(4 * t));

    const word = document.createElement("span");
    word.className = "love-word";
    word.textContent = "I love you";

    word.style.left = `${150 + x * 7}px`;
    word.style.top = `${125 + y * 7}px`;

    loveHeart.appendChild(word);
}

// Birthday letter
const letterButton = document.getElementById("letterButton");
const birthdayLetter = document.getElementById("birthdayLetter");

letterButton.addEventListener("click", () => {
    birthdayLetter.classList.toggle("show");

    letterButton.textContent = birthdayLetter.classList.contains("show")
        ? "Close Your Letter ♡"
        : "Open Your Birthday Letter ♡";
});

// Secret message: Open when you miss me
const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");

secretButton.addEventListener("click", () => {
    secretMessage.classList.toggle("show");

    if (secretMessage.classList.contains("show")) {
        secretButton.innerHTML =
            '<span class="secret-heart">♥</span>' +
            '<span class="secret-text">Your message is open</span>' +
            '<span class="secret-tap">Tap to close ♡</span>';

        secretMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    } else {
        secretButton.innerHTML =
            '<span class="secret-heart">♥</span>' +
            '<span class="secret-text">A letter for you</span>' +
            '<span class="secret-tap">Tap to open ♡</span>';
    }
});

// Birthday cake candles
const wishButton = document.getElementById("wishButton");
const cakeScene = document.querySelector(".cake-scene");
const wishMessage = document.getElementById("wishMessage");
const wishInstruction = document.getElementById("wishInstruction");

wishButton.addEventListener("click", () => {
    cakeScene.classList.add("blown");

    wishInstruction.textContent =
        "Your wish has been sent to the universe ✨";

    wishMessage.classList.add("show");

    wishButton.textContent = "Wish Made ❤️";
    wishButton.disabled = true;
});

// Floating hearts
const heartsContainer = document.getElementById("heartsContainer");

function createFloatingHeart() {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);
}

setInterval(createFloatingHeart, 700);