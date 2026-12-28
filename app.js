const surahs = [
  ["الفاتحة","Al-Fatihah",7,"مكية"],["البقرة","Al-Baqarah",286,"مدنية"],["آل عمران","Ali 'Imran",200,"مدنية"],["النساء","An-Nisa",176,"مدنية"],["المائدة","Al-Ma'idah",120,"مدنية"],["الأنعام","Al-An'am",165,"مكية"],["الأعراف","Al-A'raf",206,"مكية"],["الأنفال","Al-Anfal",75,"مدنية"],["التوبة","At-Tawbah",129,"مدنية"],["يونس","Yunus",109,"مكية"],["هود","Hud",123,"مكية"],["يوسف","Yusuf",111,"مكية"],["الرعد","Ar-Ra'd",43,"مدنية"],["إبراهيم","Ibrahim",52,"مكية"],["الحجر","Al-Hijr",99,"مكية"],["النحل","An-Nahl",128,"مكية"],["الإسراء","Al-Isra",111,"مكية"],["الكهف","Al-Kahf",110,"مكية"],["مريم","Maryam",98,"مكية"],["طه","Taha",135,"مكية"],["الأنبياء","Al-Anbiya",112,"مكية"],["الحج","Al-Hajj",78,"مدنية"],["المؤمنون","Al-Mu'minun",118,"مكية"],["النور","An-Nur",64,"مدنية"],["الفرقان","Al-Furqan",77,"مكية"],["الشعراء","Ash-Shu'ara",227,"مكية"],["النمل","An-Naml",93,"مكية"],["القصص","Al-Qasas",88,"مكية"],["العنكبوت","Al-'Ankabut",69,"مكية"],["الروم","Ar-Rum",60,"مكية"],["لقمان","Luqman",34,"مكية"],["السجدة","As-Sajdah",30,"مكية"],["الأحزاب","Al-Ahzab",73,"مدنية"],["سبأ","Saba",54,"مكية"],["فاطر","Fatir",45,"مكية"],["يس","Ya-Sin",83,"مكية"],["الصافات","As-Saffat",182,"مكية"],["ص","Sad",88,"مكية"],["الزمر","Az-Zumar",75,"مكية"],["غافر","Ghafir",85,"مكية"],["فصلت","Fussilat",54,"مكية"],["الشورى","Ash-Shuraa",53,"مكية"],["الزخرف","Az-Zukhruf",89,"مكية"],["الدخان","Ad-Dukhan",59,"مكية"],["الجاثية","Al-Jathiyah",37,"مكية"],["الأحقاف","Al-Ahqaf",35,"مكية"],["محمد","Muhammad",38,"مدنية"],["الفتح","Al-Fath",29,"مدنية"],["الحجرات","Al-Hujurat",18,"مدنية"],["ق","Qaf",45,"مكية"],["الذاريات","Adh-Dhariyat",60,"مكية"],["الطور","At-Tur",49,"مكية"],["النجم","An-Najm",62,"مكية"],["القمر","Al-Qamar",55,"مكية"],["الرحمن","Ar-Rahman",78,"مدنية"],["الواقعة","Al-Waqi'ah",96,"مكية"],["الحديد","Al-Hadid",29,"مدنية"],["المجادلة","Al-Mujadilah",22,"مدنية"],["الحشر","Al-Hashr",24,"مدنية"],["الممتحنة","Al-Mumtahanah",13,"مدنية"],["الصف","As-Saff",14,"مدنية"],["الجمعة","Al-Jumu'ah",11,"مدنية"],["المنافقون","Al-Munafiqun",11,"مدنية"],["التغابن","At-Taghabun",18,"مدنية"],["الطلاق","At-Talaq",12,"مدنية"],["التحريم","At-Tahrim",12,"مدنية"],["الملك","Al-Mulk",30,"مكية"],["القلم","Al-Qalam",52,"مكية"],["الحاقة","Al-Haqqah",52,"مكية"],["المعارج","Al-Ma'arij",44,"مكية"],["نوح","Nuh",28,"مكية"],["الجن","Al-Jinn",28,"مكية"],["المزمل","Al-Muzzammil",20,"مكية"],["المدثر","Al-Muddaththir",56,"مكية"],["القيامة","Al-Qiyamah",40,"مكية"],["الإنسان","Al-Insan",31,"مدنية"],["المرسلات","Al-Mursalat",50,"مكية"],["النبأ","An-Naba",40,"مكية"],["النازعات","An-Nazi'at",46,"مكية"],["عبس","'Abasa",42,"مكية"],["التكوير","At-Takwir",29,"مكية"],["الإنفطار","Al-Infitar",19,"مكية"],["المطففين","Al-Mutaffifin",36,"مكية"],["الإنشقاق","Al-Inshiqaq",25,"مكية"],["البروج","Al-Buruj",22,"مكية"],["الطارق","At-Tariq",17,"مكية"],["الأعلى","Al-A'la",19,"مكية"],["الغاشية","Al-Ghashiyah",26,"مكية"],["الفجر","Al-Fajr",30,"مكية"],["البلد","Al-Balad",20,"مكية"],["الشمس","Ash-Shams",15,"مكية"],["الليل","Al-Layl",21,"مكية"],["الضحى","Ad-Duha",11,"مكية"],["الشرح","Ash-Sharh",8,"مكية"],["التين","At-Tin",8,"مكية"],["العلق","Al-'Alaq",19,"مكية"],["القدر","Al-Qadr",5,"مكية"],["البينة","Al-Bayyinah",8,"مدنية"],["الزلزلة","Az-Zalzalah",8,"مدنية"],["العاديات","Al-'Adiyat",11,"مكية"],["القارعة","Al-Qari'ah",11,"مكية"],["التكاثر","At-Takathur",8,"مكية"],["العصر","Al-'Asr",3,"مكية"],["الهمزة","Al-Humazah",9,"مكية"],["الفيل","Al-Fil",5,"مكية"],["قريش","Quraysh",4,"مكية"],["الماعون","Al-Ma'un",7,"مكية"],["الكوثر","Al-Kawthar",3,"مكية"],["الكافرون","Al-Kafirun",6,"مكية"],["النصر","An-Nasr",3,"مدنية"],["المسد","Al-Masad",5,"مكية"],["الإخلاص","Al-Ikhlas",4,"مكية"],["الفلق","Al-Falaq",5,"مكية"],["الناس","An-Nas",6,"مكية"]
];

const reciters = [
  { name: "مشاري راشد العفاسي", server: "https://server8.mp3quran.net/afs/" },
  { name: "عبد الباصط عبد الصمد", server: "https://server7.mp3quran.net/basit/" },
  { name: "ماهر المعيقلي", server: "https://server12.mp3quran.net/maher/" },
  { name: "ياسر الدوسري", server: "https://server11.mp3quran.net/yasser/" },
  { name: "أحمد العجمي", server: "https://server10.mp3quran.net/ajm/" },
  { name: "محمد صديق المنشاوي", server: "https://server10.mp3quran.net/minsh/" },
  { name: "عبد الرحمن السديس", server: "https://server11.mp3quran.net/sds/" }
];

const els = {
  surahList: document.querySelector("#surahList"),
  surahSearch: document.querySelector("#surahSearch"),
  quranText: document.querySelector("#quranText"),
  basmalah: document.querySelector("#basmalah"),
  surahTitle: document.querySelector("#surahTitle"),
  surahMeta: document.querySelector("#surahMeta"),
  topSurahName: document.querySelector("#topSurahName"),
  surahType: document.querySelector("#surahType"),
  playerSurahName: document.querySelector("#playerSurahName"),
  prevName: document.querySelector("#prevName"),
  nextName: document.querySelector("#nextName"),
  audio: document.querySelector("#audio"),
  playButton: document.querySelector("#playButton"),
  seekBar: document.querySelector("#seekBar"),
  currentTime: document.querySelector("#currentTime"),
  duration: document.querySelector("#duration"),
  reciterSelect: document.querySelector("#reciterSelect"),
  volumeBar: document.querySelector("#volumeBar"),
  favoriteButton: document.querySelector("#favoriteButton"),
  toast: document.querySelector("#toast")
};

let currentSurah = 1;
let favorites = JSON.parse(localStorage.getItem("quranFavorites") || "[]");
let currentPage = 1;
let readerMode = "surah";
let isReadingOnly = false;

function pad(number) {
  return String(number).padStart(3, "0");
}

function renderSurahList(filter = "") {
  const normalized = filter.trim();
  els.surahList.innerHTML = surahs.map((surah, index) => {
    const number = index + 1;
    if (normalized && !surah[0].includes(normalized) && !surah[1].toLowerCase().includes(normalized.toLowerCase()) && String(number) !== normalized) return "";
    return `
      <button class="surah-item ${number === currentSurah ? "active" : ""}" data-surah="${number}">
        <span class="surah-number">${pad(number)}</span>
        <span><span class="surah-name">${surah[0]}</span><span class="surah-english">${surah[1]}</span></span>
        <span class="surah-meta">${surah[2]} آية</span>
      </button>`;
  }).join("");
}

function renderReciters() {
  els.reciterSelect.innerHTML = reciters.map((reader, index) =>
    `<option value="${index}">${reader.name}</option>`
  ).join("");
}

async function loadSurah(number) {
  currentSurah = number;
  const surah = surahs[number - 1];
  els.topSurahName.textContent = surah[0];
  els.surahType.textContent = `سورة ${surah[3]}`;
  els.surahTitle.textContent = `سُورَةُ ${surah[0]}`;
  els.surahMeta.textContent = `${surah[2]} آية • ${surah[3]}`;
  els.playerSurahName.textContent = surah[0];
  els.prevName.textContent = number > 1 ? surahs[number - 2][0] : "—";
  els.nextName.textContent = number < 114 ? surahs[number][0] : "—";
  els.basmalah.hidden = number === 9;
  els.basmalah.textContent = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
  els.quranText.innerHTML = '<div class="loading"><span></span><span></span><span></span></div>';
  renderSurahList(els.surahSearch.value);
  updateFavoriteButton();
  history.replaceState(null, "", `#sura-${number}`);

  try {
    const response = await fetch(`https://api.alquran.cloud/v1/surah/${number}/quran-uthmani`);
    if (!response.ok) throw new Error("Network response failed");
    const data = await response.json();
    if (data.code !== 200) throw new Error("Invalid response");
    currentPage = data.data.ayahs[0].page || currentPage;
    const ayahs = number === 1 ? data.data.ayahs.slice(1) : data.data.ayahs;
    if (number === 1 && data.data.ayahs[0]) {
      els.basmalah.innerHTML = `<span class="ayah">${data.data.ayahs[0].text}<span class="ayah-number">1</span></span>`;
    }
    els.quranText.innerHTML = ayahs.map(ayah =>
      `<span class="ayah" data-ayah="${ayah.numberInSurah}">${ayah.text}<span class="ayah-number">${ayah.numberInSurah}</span></span> `
    ).join("");
    if (readerMode === "mushaf") loadMushafPage(currentPage);
  } catch (error) {
    if (number === 1) {
      const fatiha = [
        "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        "الرَّحْمَٰنِ الرَّحِيمِ",
        "مَالِكِ يَوْمِ الدِّينِ",
        "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
      ];
      els.basmalah.innerHTML = '<span class="ayah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ<span class="ayah-number">1</span></span>';
      els.quranText.innerHTML = fatiha.map((text, index) =>
        `<span class="ayah" data-ayah="${index + 2}">${text}<span class="ayah-number">${index + 2}</span></span> `
      ).join("");
    } else {
      els.quranText.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:14px">تعذّر تحميل نص السورة. تحقق من اتصال الإنترنت وحاول مرة أخرى.</p>';
    }
  }
  if (!isReadingOnly) updateAudioSource(false);
  closeSidebar();
}

function updateAudioSource(shouldPlay = false) {
  const reader = reciters[Number(els.reciterSelect.value || 0)];
  els.audio.src = `${reader.server}${pad(currentSurah)}.mp3`;
  els.audio.load();
  if (shouldPlay) els.audio.play().catch(() => showToast("تعذّر تشغيل التلاوة"));
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.remove("show"), 1800);
}

function updateFavoriteButton() {
  const active = favorites.includes(currentSurah);
  els.favoriteButton.classList.toggle("favorite-active", active);
  els.favoriteButton.setAttribute("aria-label", active ? "إزالة من المفضلة" : "إضافة إلى المفضلة");
  const readerFavorite = document.querySelector("#favoriteSurahButton");
  readerFavorite.classList.toggle("favorite-active", active);
}

function toggleFavorite() {
  if (favorites.includes(currentSurah)) {
    favorites = favorites.filter(number => number !== currentSurah);
    showToast("تمت الإزالة من المفضلة");
  } else {
    favorites.push(currentSurah);
    showToast("تمت الإضافة إلى المفضلة");
  }
  localStorage.setItem("quranFavorites", JSON.stringify(favorites));
  updateFavoriteButton();
  renderFavorites();
}

function renderFavorites() {
  const grid = document.querySelector("#favoriteGrid");
  if (!favorites.length) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--muted);font-size:12px;padding:40px">لا توجد سور في المفضلة بعد</p>';
    return;
  }
  grid.innerHTML = favorites.map(number => {
    const surah = surahs[number - 1];
    return `<button class="surah-item" data-surah="${number}"><span class="surah-number">${pad(number)}</span><span><span class="surah-name">${surah[0]}</span><span class="surah-english">${surah[1]}</span></span><span class="surah-meta">${surah[2]} آية</span></button>`;
  }).join("");
}

function openSidebar() {
  document.querySelector("#sidebar").classList.add("open");
  document.querySelector("#sidebarOverlay").classList.add("show");
}
function closeSidebar() {
  document.querySelector("#sidebar").classList.remove("open");
  document.querySelector("#sidebarOverlay").classList.remove("show");
}

async function loadMushafPage(page) {
  currentPage = Math.min(604, Math.max(1, Number(page) || 1));
  document.querySelector("#pageNumber").value = currentPage;
  document.querySelector("#prevPageNumber").textContent = currentPage > 1 ? currentPage - 1 : "—";
  document.querySelector("#nextPageNumber").textContent = currentPage < 604 ? currentPage + 1 : "—";

  const image = document.querySelector("#mushafImage");
  const fallback = document.querySelector("#mushafFallback");
  fallback.style.display = "none";
  image.style.display = "block";

  const imageUrls = [
    `https://cdn.islamic.network/quran-pages/indopak/${currentPage}.png`,
    `https://cdn.islamic.network/quran-pages/1/${currentPage}.png`,
    `https://cdn.islamic.network/quran-pages/indopak/${currentPage}.jpg`
  ];
  let imageIndex = 0;
  image.onerror = () => {
    imageIndex += 1;
    if (imageIndex < imageUrls.length) {
      image.src = imageUrls[imageIndex];
    } else {
      image.style.display = "none";
      fallback.style.display = "block";
      fallback.innerHTML = '<div class="loading"><span></span><span></span><span></span></div>';
      loadMushafText(currentPage);
    }
  };
  image.src = imageUrls[0];
  history.replaceState(null, "", `#page-${currentPage}`);
}

async function loadMushafText(page) {
  const fallback = document.querySelector("#mushafFallback");
  try {
    const response = await fetch(`https://api.alquran.cloud/v1/page/${page}/quran-uthmani`);
    if (!response.ok) throw new Error("Network response failed");
    const data = await response.json();
    if (data.code !== 200) throw new Error("Invalid response");
    fallback.innerHTML = data.data.ayahs.map(ayah =>
      `<span class="ayah">${ayah.text}<span class="ayah-number">${ayah.numberInSurah}</span></span> `
    ).join("");
  } catch (error) {
    fallback.innerHTML = '<p style="text-align:center;color:#777;font-size:14px">تعذّر تحميل صفحة المصحف. تحقق من اتصال الإنترنت وحاول مرة أخرى.</p>';
  }
}

function setReaderMode(mode) {
  readerMode = mode;
  document.querySelectorAll(".mode-btn").forEach(button =>
    button.classList.toggle("active", button.dataset.mode === mode)
  );
  const isMushaf = mode === "mushaf";
  document.querySelector(".surah-header").hidden = isMushaf;
  document.querySelector("#basmalah").hidden = isMushaf;
  document.querySelector("#quranText").hidden = isMushaf;
  document.querySelector(".surah-navigation").hidden = isMushaf;
  document.querySelector("#mushafView").hidden = !isMushaf;
  if (isMushaf) loadMushafPage(currentPage);
  else history.replaceState(null, "", `#sura-${currentSurah}`);
}

els.surahList.addEventListener("click", event => {
  const item = event.target.closest("[data-surah]");
  if (item) loadSurah(Number(item.dataset.surah));
});
els.surahSearch.addEventListener("input", event => renderSurahList(event.target.value));

document.querySelector("#prevSurah").addEventListener("click", () => {
  if (currentSurah > 1) loadSurah(currentSurah - 1);
});
document.querySelector("#nextSurah").addEventListener("click", () => {
  if (currentSurah < 114) loadSurah(currentSurah + 1);
});
document.querySelector("#previousTrack").addEventListener("click", () => {
  if (currentSurah > 1) loadSurah(currentSurah - 1);
});
document.querySelector("#nextTrack").addEventListener("click", () => {
  if (currentSurah < 114) loadSurah(currentSurah + 1);
});

els.playButton.addEventListener("click", () => {
  if (!els.audio.src) updateAudioSource(false);
  if (els.audio.paused) els.audio.play().catch(() => showToast("تعذّر تشغيل التلاوة"));
  else els.audio.pause();
});
els.audio.addEventListener("play", () => document.querySelector("#audioPlayer").classList.add("playing"));
els.audio.addEventListener("pause", () => document.querySelector("#audioPlayer").classList.remove("playing"));
els.audio.addEventListener("loadedmetadata", () => els.duration.textContent = formatTime(els.audio.duration));
els.audio.addEventListener("timeupdate", () => {
  els.currentTime.textContent = formatTime(els.audio.currentTime);
  if (els.audio.duration) els.seekBar.value = (els.audio.currentTime / els.audio.duration) * 100;
});
els.audio.addEventListener("ended", () => {
  if (currentSurah < 114) loadSurah(currentSurah + 1);
  setTimeout(() => els.audio.play().catch(() => {}), 300);
});
els.seekBar.addEventListener("input", () => {
  if (els.audio.duration) els.audio.currentTime = (Number(els.seekBar.value) / 100) * els.audio.duration;
});
els.reciterSelect.addEventListener("change", () => updateAudioSource(!els.audio.paused));
els.volumeBar.addEventListener("input", () => els.audio.volume = Number(els.volumeBar.value) / 100);
els.audio.volume = 0.8;

document.querySelector("#downloadButton").addEventListener("click", () => {
  if (!els.audio.src) return;
  const link = document.createElement("a");
  link.href = els.audio.src;
  link.download = `${surahs[currentSurah - 1][0]}.mp3`;
  link.click();
});
els.favoriteButton.addEventListener("click", toggleFavorite);
document.querySelector("#favoriteSurahButton").addEventListener("click", toggleFavorite);

document.querySelectorAll(".mode-btn").forEach(button => {
  button.addEventListener("click", () => setReaderMode(button.dataset.mode));
});
document.querySelector("#pageNumber").addEventListener("change", event => loadMushafPage(event.target.value));
document.querySelector("#prevPage").addEventListener("click", () => loadMushafPage(currentPage - 1));
document.querySelector("#nextPage").addEventListener("click", () => loadMushafPage(currentPage + 1));

document.querySelector("#themeButton").addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  localStorage.setItem("quranTheme", dark ? "dark" : "light");
});

document.querySelector("#menuButton").addEventListener("click", openSidebar);
document.querySelector("#closeSidebar").addEventListener("click", closeSidebar);
document.querySelector("#sidebarOverlay").addEventListener("click", closeSidebar);

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const view = button.dataset.view;
    const favoritesView = view === "favorites";
    isReadingOnly = view === "reading";
    document.body.classList.toggle("reading-only", isReadingOnly);
    document.querySelector("#readerView").hidden = favoritesView;
    document.querySelector("#favoritesView").hidden = !favoritesView;
    if (favoritesView) {
      renderFavorites();
    } else if (isReadingOnly) {
      els.audio.pause();
      els.audio.removeAttribute("src");
      els.audio.load();
    } else {
      updateAudioSource(false);
    }
  });
});
document.querySelector("#favoriteGrid").addEventListener("click", event => {
  const item = event.target.closest("[data-surah]");
  if (item) {
    document.querySelector('[data-view="reader"]').click();
    loadSurah(Number(item.dataset.surah));
  }
});

const savedTheme = localStorage.getItem("quranTheme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
renderSurahList();
renderReciters();
renderFavorites();

const hashMatch = location.hash.match(/sura-(\d+)/);
const pageHashMatch = location.hash.match(/page-(\d+)/);
const initialSurah = hashMatch ? Math.min(114, Math.max(1, Number(hashMatch[1]))) : 1;
if (pageHashMatch) {
  setReaderMode("mushaf");
  loadMushafPage(pageHashMatch[1]);
} else {
  loadSurah(initialSurah);
}
