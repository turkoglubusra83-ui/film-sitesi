const API_KEY = "7588eaf1bdb7fe4f98bd2979b5662e6b";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const aramaInput = document.getElementById("aramaInput");
const araBtn = document.getElementById("araBtn");
const onerBtn = document.getElementById("onerBtn");
const filmListesi = document.getElementById("filmListesi");

// Filmleri ekrana çizen fonksiyon
function filmleriGoster(filmler) {
  filmListesi.innerHTML = ""; // Önceki sonuçları temizle

  if (!filmler || filmler.length === 0) {
    filmListesi.innerHTML = "<p>Film bulunamadı.</p>";
    return;
  }

  filmler.forEach((film) => {
    const afis = film.poster_path
      ? `${IMG_URL}${film.poster_path}`
      : "https://via.placeholder.com/300x450?text=Afis+Yok";

    const puan = film.vote_average ? film.vote_average.toFixed(1) : "N/A";
    const yil = film.release_date ? film.release_date.slice(0, 4) : "-";
    const ozet = film.overview || "Özet bulunmuyor.";

    const kart = document.createElement("div");
    kart.className = "kart";
    kart.innerHTML = `
      <img src="${afis}" alt="${film.title}" />
      <div class="kart-icerik">
        <h3>${film.title} (${yil})</h3>
        <div class="puan">⭐ ${puan} / 10</div>
        <p class="ozet">${ozet.slice(0, 130)}...</p>
      </div>
    `;

    filmListesi.appendChild(kart);
  });
}

// Popüler filmleri getir
async function populerFilmleriGetir() {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=tr-TR`);
  const data = await res.json();
  filmleriGoster(data.results);
}

// Film ara
async function filmAra() {
  const kelime = aramaInput.value.trim();
  if (!kelime) {
    populerFilmleriGetir();
    return;
  }

  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=tr-TR&query=${encodeURIComponent(kelime)}`
  );
  const data = await res.json();
  filmleriGoster(data.results);
}

// Rastgele 1 film öner
async function rastgeleFilmOner() {
  const rastgeleSayfa = Math.floor(Math.random() * 10) + 1;
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=tr-TR&page=${rastgeleSayfa}`
  );
  const data = await res.json();
  const filmler = data.results;
  const secilenFilm = filmler[Math.floor(Math.random() * filmler.length)];
  filmleriGoster([secilenFilm]);
}

araBtn.addEventListener("click", filmAra);
aramaInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") filmAra();
});
onerBtn.addEventListener("click", rastgeleFilmOner);

// Sayfa açılınca çalıştır
populerFilmleriGetir();