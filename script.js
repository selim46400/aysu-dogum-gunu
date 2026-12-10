
function ekranDegistir(hedef) {
  document.querySelectorAll(".screen").forEach(ekran => {
    ekran.classList.remove("active");
  });

  const yeniEkran = document.getElementById(hedef);

  if (!yeniEkran) return;

  yeniEkran.classList.add("active");
  window.scrollTo(0, 0);

  if (hedef === "video") {
    const video = document.getElementById("aysuVideo");
    const devam = document.getElementById("videoDevam");

    devam.classList.add("hidden");
    video.load();
  }
}

const video = document.getElementById("aysuVideo");
const devamButonu = document.getElementById("videoDevam");

if (video && devamButonu) {
  video.addEventListener("ended", function () {
    devamButonu.classList.remove("hidden");
  });

  video.addEventListener("play", function () {
    devamButonu.classList.add("hidden");
  });

  video.addEventListener("error", function () {
    console.log("Video yüklenemedi. Dosya yolunu kontrol et.");
  });
}

console.log("Aysu'ya özel sürpriz hazır!");
