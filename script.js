const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".culture-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    cards.forEach((card) => {
      const matches = selectedCategory === "semua" ||
        card.dataset.category === selectedCategory;
      card.classList.toggle("hidden", !matches);
    });
  });
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("show"));
});

// Pop-up informasi budaya
const detail = {
  "Rumah Gadang": ["Rumah keluarga besar Minangkabau yang diwariskan menurut garis ibu. Di halamannya biasa berdiri rangkiang, lumbung untuk menyimpan padi.", "Atap gonjongnya yang runcing sering dikaitkan dengan bentuk tanduk kerbau."],
  "Rumah Joglo": ["Rumah tradisional Jawa dengan atap tinggi di bagian tengah. Dahulu joglo lekat dengan kalangan bangsawan dan orang berada.", "Atap tengahnya ditopang empat tiang utama yang disebut saka guru."],
  "Tongkonan": ["Rumah adat milik satu rumpun keluarga Toraja, tempat bermusyawarah dan menjalankan upacara adat.", "Deretan tanduk kerbau di bagian depan menandakan kedudukan keluarga."],
  "Kebaya": ["Busana atasan perempuan yang biasa dipadukan dengan kain batik atau songket, dipakai sehari-hari maupun pada acara resmi.", "Pada 2024 kebaya diakui UNESCO lewat pengajuan bersama Indonesia, Malaysia, Brunei, Singapura, dan Thailand."],
  "Baju Bodo": ["Busana perempuan Bugis-Makassar berbentuk segi empat, longgar, dan tipis, dipadukan dengan sarung.", "Secara tradisi, warnanya dapat menunjukkan usia atau kedudukan pemakainya."],
  "Payas Agung": ["Tata busana adat Bali yang paling mewah, dipakai pada upacara seperti pernikahan dan potong gigi.", "Ciri yang menonjol adalah mahkota keemasan berhias bunga."],
  "Tari Saman": ["Tarian masyarakat Gayo yang dibawakan sambil duduk berbaris, diiringi syair, tepukan tangan, dada, dan paha.", "UNESCO memasukkannya ke daftar warisan yang perlu pelindungan mendesak pada 2011."],
  "Tari Kecak": ["Pertunjukan dengan paduan suara puluhan penari laki-laki yang biasanya membawakan kisah Ramayana.", "Bentuk pertunjukannya dikembangkan pada 1930-an oleh Wayan Limbak bersama pelukis Walter Spies."],
  "Tari Piring": ["Tarian Minangkabau yang awalnya terkait ungkapan syukur atas hasil panen.", "Penari mengetukkan cincin ke piring untuk menghasilkan irama."],
  "Rendang": ["Daging yang dimasak perlahan dengan santan dan rempah selama berjam-jam hingga kering dan gelap.", "Karena dimasak lama, rendang tahan disimpan sehingga cocok untuk bekal merantau."],
  "Gudeg": ["Nangka muda yang dimasak lama dengan santan dan gula aren, disajikan bersama ayam, telur, dan sambal krecek.", "Warna cokelat kemerahannya berasal dari daun jati."],
  "Papeda": ["Makanan pokok dari sagu bertekstur lengket, biasa disantap dengan ikan kuah kuning.", "Papeda diambil dengan cara digulung memakai sepasang sumpit atau garpu kayu."]
};

const modal = document.createElement("dialog");
modal.className = "modal";
modal.innerHTML = '<button class="modal-close" aria-label="Tutup">×</button><div class="modal-img"><img alt=""></div><div class="modal-body"><small></small><h3></h3><p class="modal-desc"></p><p class="modal-fact"></p></div>';
document.body.appendChild(modal);
const pick = (s) => modal.querySelector(s);
const photo = pick("img");
photo.onerror = () => { photo.hidden = true; };

cards.forEach((card) => {
  const name = card.querySelector("h3").textContent;
  const open = () => {
    photo.hidden = false;
    photo.src = card.querySelector("img").getAttribute("src");
    photo.alt = name;
    pick("small").textContent = card.querySelector(".image-label").textContent;
    pick("h3").textContent = name;
    pick(".modal-desc").textContent = detail[name][0];
    pick(".modal-fact").textContent = detail[name][1];
    modal.showModal();
  };
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.addEventListener("click", open);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });
});

pick(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
