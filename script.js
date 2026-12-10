
const screens = document.querySelectorAll(".screen");
const birthdayVideo = document.getElementById("birthdayVideo");
const videoContinue = document.getElementById("videoContinue");
const envelope = document.getElementById("envelope");
const letterText = document.getElementById("letterText");

// Ekranlar arasında geçiş
function showScreen(screenNumber) {
    screens.forEach(screen => screen.classList.remove("active"));

    const targetScreen = document.getElementById(`screen${screenNumber}`);

    if (targetScreen) {
        targetScreen.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

// İlk ekrandan videoya geçiş
function startSurprise() {
    showScreen(2);

    if (birthdayVideo) {
        videoContinue.classList.add("hidden");
        birthdayVideo.currentTime = 0;

        const playPromise = birthdayVideo.play();

        if (playPromise !== undefined) {
            playPromise.catch(() => {
                birthdayVideo.controls = true;
            });
        }
    }
}

// Video bitince devam butonunu göster
if (birthdayVideo) {
    birthdayVideo.addEventListener("ended", () => {
        videoContinue.classList.remove("hidden");
    });

    birthdayVideo.addEventListener("play", () => {
        videoContinue.classList.add("hidden");
    });
}

// Fotoğraftan mektup ekranına geçiş
function openLetter() {
    showScreen(4);

    if (envelope) {
        envelope.classList.remove("opened");
    }

    if (letterText) {
        letterText.classList.add("hidden");
    }
}

// Zarfı aç ve mektubu göster
function revealLetter() {
    if (!envelope || envelope.classList.contains("opened")) return;

    envelope.classList.add("opened");

    setTimeout(() => {
        if (letterText) {
            letterText.classList.remove("hidden");

            setTimeout(() => {
                letterText.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 200);
        }
    }, 850);
}

// Arka planda parlayan yıldızlar
function createStars() {
    const starsContainer = document.getElementById("stars");

    if (!starsContainer) return;

    for (let i = 0; i < 75; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 4 + "s";
        star.style.animationDuration = (2 + Math.random() * 4) + "s";

        starsContainer.appendChild(star);
    }
}

// Sayfa açıldığında yıldızları oluştur
document.addEventListener("DOMContentLoaded", createStars);
