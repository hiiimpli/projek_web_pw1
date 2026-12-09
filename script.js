const categories = ["Desain", "Teknologi", "Kreatif", "Bisnis", "Pendidikan", "Kesehatan", "Lingkungan", "Kuliner"];
const profiles = [
  {
    id: "azka",
    name: "Azka Insan Rabbani",
    location: "Jakarta, Indonesia",
    role: "Product Designer yang merancang pengalaman digital lebih manusiawi.",
    category: "Desain",
    tags: ["Product Design", "Figma", "UX Research"],
    avatar: "🐱",
    cover: "#929782",
    connections: "128 koneksi",
    featured: true,
    bio: "Saya percaya desain yang baik dimulai dengan mendengarkan. Selama 6 tahun, saya membantu tim produk mengubah kebutuhan kompleks menjadi pengalaman digital yang terasa sederhana dan dekat."
  },
  {
    id: "irpan",
    name: "Ahmad Irfan",
    location: "Jakarta Barat, Indonesia",
    role: "Software Engineer membangun produk yang berdampak dan mudah digunakan.",
    category: "Teknologi",
    tags: ["Frontend", "React", "Accessibility"],
    avatar: "🦊",
    cover: "#7e8b83",
    connections: "96 koneksi",
    featured: true,
    bio: "Engineer yang senang merawat detail — dari aksesibilitas sampai performa. Saat ini saya membangun produk web untuk membantu bisnis kecil berkembang."
  },
  {
    id: "rafli",
    name: "Muhammad Rafli",
    location: "BSD, Indonesia",
    role: "Brand Strategist merangkai cerita yang membuat sebuah brand diingat.",
    category: "Kreatif",
    tags: ["Branding", "Storytelling", "Strategy"],
    avatar: "🍊",
    cover: "#b89579",
    connections: "214 koneksi",
    featured: true,
    bio: "Saya membantu brand menemukan suaranya dan bercerita dengan jujur. Kolaborasi terbaik bagi saya selalu dimulai dari rasa ingin tahu dan secangkir kopi."
  },
  {
    id: "rizki",
    name: "Rizki Ramadani",
    location: "Jakarta, Indonesia",
    role: "Fotografer dan art director dengan perhatian pada cerita sehari-hari.",
    category: "Kreatif",
    tags: ["Fotografi", "Art Direction", "Visual"],
    avatar: "🐻",
    cover: "#9a8c79",
    connections: "87 koneksi",
    featured: false,
    bio: "Fotografer yang tertarik pada manusia, ruang, dan hal-hal kecil yang sering luput. Saya bekerja bersama tim kreatif untuk membuat visual yang punya rasa."
  },
  {
    id: "nabila",
    name: "Nabila Putri",
    location: "Bandung, Indonesia",
    role: "Wirausaha sosial membantu usaha lokal tumbuh dengan strategi yang berkelanjutan.",
    category: "Bisnis",
    tags: ["Kewirausahaan", "Strategi Bisnis", "UMKM"],
    avatar: "🐝",
    cover: "#ad9a79",
    connections: "153 koneksi",
    featured: true,
    bio: "Saya mendampingi usaha kecil membangun model bisnis yang sehat sekaligus memberi dampak baik bagi komunitas."
  },
  {
    id: "dimas",
    name: "Dimas Pratama",
    location: "Yogyakarta, Indonesia",
    role: "Pendidik dan perancang pengalaman belajar yang menyenangkan.",
    category: "Pendidikan",
    tags: ["Pendidikan", "Kurikulum", "EdTech"],
    avatar: "📚",
    cover: "#8c9a83",
    connections: "102 koneksi",
    featured: false,
    bio: "Saya merancang materi dan pengalaman belajar yang inklusif, praktis, dan mudah diakses oleh semua orang."
  },
  {
    id: "salma",
    name: "Salma Azzahra",
    location: "Surabaya, Indonesia",
    role: "Ahli gizi mengubah informasi kesehatan menjadi kebiasaan sehari-hari.",
    category: "Kesehatan",
    tags: ["Nutrisi", "Wellness", "Edukasi Kesehatan"],
    avatar: "🍓",
    cover: "#b78273",
    connections: "119 koneksi",
    featured: true,
    bio: "Saya percaya hidup sehat berawal dari langkah sederhana. Senang berbagi pengetahuan gizi yang berbasis bukti dan mudah dipraktikkan."
  },
  {
    id: "bagas",
    name: "Bagas Wicaksono",
    location: "Denpasar, Indonesia",
    role: "Penggerak komunitas lingkungan untuk kota dan pesisir yang lebih lestari.",
    category: "Lingkungan",
    tags: ["Konservasi", "Ekonomi Sirkular", "Komunitas"],
    avatar: "🐢",
    cover: "#728978",
    connections: "76 koneksi",
    featured: false,
    bio: "Saya bekerja bersama warga dan relawan untuk membangun kebiasaan ramah lingkungan yang berdampak jangka panjang."
  },
  {
    id: "maya",
    name: "Maya Lestari",
    location: "Semarang, Indonesia",
    role: "Koki dan pemilik usaha kuliner yang mengangkat bahan pangan lokal.",
    category: "Kuliner",
    tags: ["Kuliner", "Pangan Lokal", "Pengembangan Produk"],
    avatar: "🥑",
    cover: "#91a078",
    connections: "134 koneksi",
    featured: true,
    bio: "Dapur saya menjadi tempat bereksperimen dengan resep, cerita, dan bahan lokal. Saya ingin kuliner Indonesia semakin dikenal."
  },
  {
    id: "arya",
    name: "Arya Mahendra",
    location: "Jakarta, Indonesia",
    role: "Peneliti UX menyatukan kebutuhan pengguna dan keputusan produk.",
    category: "Desain",
    tags: ["UX Research", "Usability", "Figma"],
    avatar: "🦉",
    cover: "#8a8b77",
    connections: "91 koneksi",
    featured: false,
    bio: "Saya membantu tim memahami masalah pengguna sebelum merancang solusi, melalui riset yang terukur dan kolaboratif."
  },
  {
    id: "kevin",
    name: "Kevin Santoso",
    location: "Malang, Indonesia",
    role: "Data analyst mengubah data menjadi keputusan yang lebih jelas.",
    category: "Teknologi",
    tags: ["Analitik Data", "Python", "Visualisasi"],
    avatar: "🧩",
    cover: "#81928e",
    connections: "112 koneksi",
    featured: false,
    bio: "Saya senang menyederhanakan data yang rumit menjadi insight yang bisa digunakan oleh tim produk dan bisnis."
  },
  {
    id: "putri",
    name: "Putri Anindya",
    location: "Bogor, Indonesia",
    role: "Ilustrator editorial yang bercerita lewat bentuk dan warna.",
    category: "Kreatif",
    tags: ["Ilustrasi", "Editorial", "Procreate"],
    avatar: "🦋",
    cover: "#a88791",
    connections: "167 koneksi",
    featured: true,
    bio: "Saya membuat ilustrasi untuk publikasi, kampanye, dan brand yang ingin menyampaikan cerita dengan hangat."
  }
];

const grid = document.querySelector("#profile-grid");
const searchInput = document.querySelector("#search-input");
let filterButtons = [...document.querySelectorAll(".filter-chip")];
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#profile-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
const filterContainer = document.querySelector(".filters");
let activeFilter = "Semua";
let featuredFirst = true;
let toastTimer;
const savedProfiles = new Set();

filterContainer.insertAdjacentHTML("beforeend", categories.map((category) =>
  `<button class="filter-chip" data-filter="${category}" aria-pressed="false">${category}</button>`
).join(""));
filterButtons = [...document.querySelectorAll(".filter-chip")];

function avatarImage(icon, background) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="64" fill="${background}"/><circle cx="64" cy="64" r="48" fill="#ffffff" fill-opacity=".28"/><text x="64" y="82" text-anchor="middle" font-size="58">${icon}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function getVisibleProfiles() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  return profiles
    .filter((profile) => {
      const searchable = [profile.name, profile.location, profile.role, profile.category, ...profile.tags].join(" ").toLocaleLowerCase("id");
      return (!query || searchable.includes(query)) && (activeFilter === "Semua" || profile.category === activeFilter);
    })
    .sort((first, second) => featuredFirst ? Number(second.featured) - Number(first.featured) : first.name.localeCompare(second.name, "id"));
}

function renderProfiles() {
  const visibleProfiles = getVisibleProfiles();
  grid.innerHTML = visibleProfiles.map((profile, index) => `
    <article class="profile-card" style="--cover:${profile.cover};animation-delay:${index * 55}ms">
      <div class="card-cover">
        <span class="cover-number">${String(profiles.indexOf(profile) + 1).padStart(2, "0")}</span>
        <button class="bookmark-button${savedProfiles.has(profile.id) ? " saved" : ""}" data-save="${profile.id}" aria-label="${savedProfiles.has(profile.id) ? "Hapus " + profile.name + " dari " : "Simpan " + profile.name + " ke "}profil tersimpan" aria-pressed="${savedProfiles.has(profile.id)}">${savedProfiles.has(profile.id) ? "♥" : "♡"}</button>
      </div>
      <div class="card-body">
        <img class="avatar" src="${avatarImage(profile.avatar, profile.cover)}" alt="Ilustrasi avatar ${profile.name}" loading="lazy">
        <div class="card-heading"><h3 class="card-name">${profile.name}<span class="verified" title="Profil terverifikasi">✓</span></h3></div>
        <p class="card-location">${profile.location}</p>
        <p class="card-role">${profile.role}</p>
        <div class="card-tags">${profile.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <div class="card-footer"><span class="connection">${profile.connections}</span><button class="view-profile" data-profile="${profile.id}">Lihat profil <span aria-hidden="true">↗</span></button></div>
      </div>
    </article>
  `).join("");
  const count = visibleProfiles.length;
  document.querySelector("#result-count").textContent = `${count} ditemukan`;
  document.querySelector("#member-count").textContent = String(count).padStart(2, "0");
  document.querySelector(".directory-footer span:first-child").innerHTML = `MENAMPILKAN <strong id="footer-count">${String(count).padStart(2, "0")}</strong> DARI ${profiles.length} PROFIL`;
  emptyState.hidden = count > 0;
  grid.hidden = count === 0;
}

function renderDemoSession() {
  const role = localStorage.getItem("ruangkarya-demo-role");
  const name = localStorage.getItem("ruangkarya-demo-name");
  if (!name || (role !== "user" && role !== "admin")) return;

  const controls = document.querySelector(".topbar-right");
  const identity = document.createElement("span");
  identity.className = "session-identity";
  identity.textContent = `${name} · ${role === "admin" ? "Admin" : "Pengguna Demo"}`;

  const signOut = document.createElement("button");
  signOut.className = "button button-dark button-small";
  signOut.type = "button";
  signOut.textContent = "Keluar";
  signOut.addEventListener("click", () => {
    localStorage.removeItem("ruangkarya-demo-role");
    localStorage.removeItem("ruangkarya-demo-name");
    window.location.reload();
  });

  controls.replaceChildren(identity, signOut);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2300);
}

function openProfile(profileId) {
  const profile = profiles.find((item) => item.id === profileId);
  if (!profile) return;
  dialogContent.innerHTML = `
    <div class="dialog-cover" style="--cover:${profile.cover}"></div>
    <div class="dialog-body">
      <img class="dialog-avatar" src="${avatarImage(profile.avatar, profile.cover)}" alt="Ilustrasi avatar ${profile.name}">
      <h2 id="dialog-name">${profile.name} <span class="verified" title="Profil terverifikasi">✓</span></h2>
      <p class="dialog-meta">${profile.role}<br>${profile.location}</p>
      <p class="dialog-bio">${profile.bio}</p>
      <p class="dialog-section-title">BIDANG & KEAHLIAN</p>
      <div class="dialog-tags">${profile.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <a class="button button-dark dialog-contact" href="mailto:halo@ruangkarya.id?subject=Terhubung%20dengan%20${encodeURIComponent(profile.name)}">Terhubung dengan ${profile.name.split(" ")[0]} <span aria-hidden="true">↗</span></a>
    </div>
  `;
  dialog.showModal();
}

searchInput.addEventListener("input", renderProfiles);
filterButtons.forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach((filter) => {
    const selected = filter === button;
    filter.classList.toggle("selected", selected);
    filter.setAttribute("aria-pressed", String(selected));
  });
  renderProfiles();
}));
document.querySelector("#sort-button").addEventListener("click", (event) => {
  featuredFirst = !featuredFirst;
  event.currentTarget.innerHTML = `${featuredFirst ? "Pilihan" : "Nama A–Z"} <span aria-hidden="true">⌄</span>`;
  renderProfiles();
});
document.querySelector("#reset-search").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "Semua";
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === activeFilter;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderProfiles();
  searchInput.focus();
});
grid.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    const profile = profiles.find((item) => item.id === saveButton.dataset.save);
    if (!profile) return;
    if (savedProfiles.has(profile.id)) {
      savedProfiles.delete(profile.id);
      showToast(`${profile.name} dihapus dari profil tersimpan.`);
    } else {
      savedProfiles.add(profile.id);
      showToast(`${profile.name} disimpan untuk nanti.`);
    }
    renderProfiles();
    return;
  }
  const profileButton = event.target.closest("[data-profile]");
  if (profileButton) openProfile(profileButton.dataset.profile);
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

renderProfiles();
renderDemoSession();
window.addEventListener("pageshow", renderDemoSession);
