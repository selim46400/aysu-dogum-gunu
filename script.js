
// EKRANLAR ARASI GEÇİŞ
function ekranDegistir(hedef) {
    document.querySelectorAll(".ekran").forEach(ekran => {
        ekran.classList.remove("aktif");
    });

    document.getElementById(hedef).classList.add("aktif");

    window.scrollTo(0, 0);

    // Video ekranına geçildiğinde videoyu hazırla
    if (hedef === "video") {
        const video = document.getElementById("aysuVideo");

        if (video.querySelector("source").getAttribute("src")) {
            video.load();
        }
    }
}

// VİDEO BİTTİĞİNDE DEVAM BUTONU AÇILSIN
const video = document.getElementById("aysuVideo");
const devamButonu = document.getElementById("videoDevam");

video.addEventListener("ended", function() {
    devamButonu.classList.remove("gizli");
});

// VİDEO BAŞLADIĞINDA DEVAM BUTONU GİZLENSİN
video.addEventListener("play", function() {
    devamButonu.classList.add("gizli");
});

console.log("Aysu'nun doğum günü sürprizi hazır!");
