const app = document.querySelector("#app");

const icons = {
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  usersRound: '<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M20 8v6M23 11h-6"/>',
};

function node(tag, options = {}, ...children) {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(options)) {
    if (key === "className") element.className = value;
    else if (key === "text") element.textContent = value;
    else if (key.startsWith("on") && typeof value === "function") element.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === "html") element.innerHTML = value;
    else if (value !== undefined && value !== null) element.setAttribute(key, value);
  }
  for (const child of children.flat(Infinity)) {
    if (child instanceof Node) element.append(child);
    else if (child !== null && child !== undefined) element.append(document.createTextNode(String(child)));
  }
  return element;
}

function icon(name, className = "") {
  return node("svg", {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.8",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
    html: icons[name] || icons.file,
  });
}

const patients = [
  { id: 1, name: "Alya Putri", nik: "•••• •••• 2481", birth: "12 Mei 1998", gender: "Perempuan", phone: "08•• •••• 1284", address: "Bandung, Jawa Barat", complaint: "Pemeriksaan rutin", status: "Aktif", date: "Hari ini, 09:15" },
  { id: 2, name: "Rizky Pratama", nik: "•••• •••• 1036", birth: "03 Okt 1992", gender: "Laki-laki", phone: "08•• •••• 3650", address: "Cimahi, Jawa Barat", complaint: "Konsultasi kesehatan", status: "Menunggu", date: "Hari ini, 08:40" },
  { id: 3, name: "Nadia Safitri", nik: "•••• •••• 7952", birth: "27 Feb 2001", gender: "Perempuan", phone: "08•• •••• 7419", address: "Bandung, Jawa Barat", complaint: "Kontrol lanjutan", status: "Selesai", date: "Kemarin, 14:20" },
  { id: 4, name: "Fajar Ramadhan", nik: "•••• •••• 4420", birth: "16 Agu 1987", gender: "Laki-laki", phone: "08•• •••• 2086", address: "Sumedang, Jawa Barat", complaint: "Pemeriksaan umum", status: "Aktif", date: "Kemarin, 10:05" },
];

let currentPage = "home";
let toastTimer;

const sidebar = node("aside", { className: "sidebar", "aria-label": "Navigasi utama" },
  node("div", { className: "brand" },
    node("div", { className: "brand-mark" }, icon("heart")),
    node("div", {}, node("div", { className: "brand-name", text: "Munirah" }), node("div", { className: "brand-caption", text: "Catatan kesehatan" })),
  ),
  node("div", { className: "nav-caption", text: "MENU UTAMA" }),
  node("nav", { className: "nav-list", "aria-label": "Menu utama" }),
  node("div", { className: "sidebar-bottom" },
    node("div", { className: "help-card" },
      node("div", { className: "help-icon" }, icon("shield")),
      node("strong", { text: "Privasi pasien utama" }),
      node("p", { text: "Gunakan data contoh saja. Lindungi informasi kesehatan pasien." }),
    ),
    node("div", { className: "sidebar-user" },
      node("div", { className: "avatar", text: "M" }),
      node("div", {}, node("div", { className: "user-name", text: "Munirah" }), node("div", { className: "user-role", text: "Administrator" })),
    ),
  ),
);
const navList = sidebar.querySelector(".nav-list");
const navItems = [
  { id: "home", label: "Beranda", icon: "grid" },
  { id: "patients", label: "Data Pasien", icon: "users" },
];

for (const item of navItems) {
  navList.append(node("button", {
    className: `nav-item${item.id === currentPage ? " active" : ""}`,
    type: "button",
    "data-page": item.id,
    onClick: () => showPage(item.id),
  }, icon(item.icon), node("span", { text: item.label })));
}

const scrim = node("div", { className: "sidebar-scrim", "aria-hidden": "true", onClick: closeSidebar });
const main = node("main", { className: "main-area" });
const topbar = node("header", { className: "topbar" });
const title = node("h1", { className: "page-title", text: "Beranda" });
const mobileMenu = node("button", { className: "icon-button mobile-menu", type: "button", "aria-label": "Buka menu", onClick: openSidebar }, icon("menu"));
const topAvatar = node("div", { className: "avatar", text: "M", "aria-label": "Munirah" });
topbar.append(
  node("div", { className: "topbar-left" },
    mobileMenu,
    node("div", {}, node("div", { className: "page-eyebrow", text: "Selamat datang kembali" }), title),
  ),
  node("div", { className: "topbar-right" },
    node("div", { className: "date-label", text: new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date()) }),
    node("button", { className: "icon-button", type: "button", "aria-label": "Notifikasi", onClick: () => showToast("Belum ada notifikasi baru.") }, icon("bell")),
    topAvatar,
  ),
);
const content = node("div", { className: "content" });
main.append(topbar, content);
const shell = node("div", { className: "app-shell" }, sidebar, scrim, main);
app.append(shell);

function openSidebar() {
  sidebar.classList.add("open");
  scrim.classList.add("open");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  scrim.classList.remove("open");
}

function showPage(page) {
  currentPage = page;
  title.textContent = page === "home" ? "Beranda" : "Data Pasien";
  navList.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.page === page));
  closeSidebar();
  renderPage();
}

function statusClass(status) {
  if (status === "Menunggu") return "waiting";
  if (status === "Selesai") return "done";
  return "";
}

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function createPatientRow(patient) {
  return node("tr", {},
    node("td", {}, node("div", { className: "patient-name-cell" },
      node("span", { className: "patient-mini-avatar", text: initials(patient.name) }),
      node("span", { text: patient.name }),
    )),
    node("td", { className: "muted-cell", text: patient.nik }),
    node("td", { className: "muted-cell", text: patient.date }),
    node("td", {}, node("span", { className: `status-pill ${statusClass(patient.status)}`, text: patient.status })),
    node("td", {}, node("button", { className: "row-action", type: "button", onClick: () => showDetails(patient) }, "Detail ", icon("chevron"))),
  );
}

function patientTable(entries) {
  const table = node("table", { className: "patient-table" });
  table.append(
    node("thead", {}, node("tr", {},
      node("th", { scope: "col", text: "NAMA PASIEN" }),
      node("th", { scope: "col", text: "NO. IDENTITAS" }),
      node("th", { scope: "col", text: "WAKTU KUNJUNGAN" }),
      node("th", { scope: "col", text: "STATUS" }),
      node("th", { scope: "col", text: "AKSI" }),
    )),
  );
  const body = node("tbody");
  if (entries.length) entries.forEach((patient) => body.append(createPatientRow(patient)));
  else body.append(node("tr", {}, node("td", { className: "empty-state", colspan: "5", text: "Tidak ada data pasien yang cocok." })));
  table.append(body);
  return table;
}

function statCard(label, value, note, iconName) {
  return node("article", { className: "stat-card" },
    node("div", { className: "stat-top" },
      node("div", { className: "stat-label", text: label }),
      node("div", { className: "stat-icon" }, icon(iconName)),
    ),
    node("div", { className: "stat-value", text: value }),
    node("div", { className: "stat-note" }, note),
  );
}

function renderHome() {
  const welcome = node("section", { className: "welcome" },
    node("div", { className: "welcome-copy" },
      node("div", { className: "welcome-kicker" }, node("span"), "DASHBOARD HARI INI"),
      node("h2", { text: "Halo, Munirah! 👋" }),
      node("p", { text: "Semua catatan pasien dalam satu tempat. Kelola data dengan rapi dan berikan perhatian terbaik." }),
      node("button", { className: "button-light", type: "button", onClick: openPatientForm }, icon("plus"), "Tambah data pasien"),
    ),
    node("div", { className: "welcome-art", "aria-hidden": "true" }, icon("heart")),
  );
  const stats = node("section", { "aria-label": "Ringkasan pasien" },
    node("div", { className: "section-heading" },
      node("div", {}, node("h3", { text: "Ringkasan pasien" }), node("p", { text: "Pantau aktivitas data pasien Anda" })),
    ),
    node("div", { className: "stats-grid" },
      statCard("Total pasien", String(patients.length), node("span", {}, node("strong", { text: "+2" }), " dari bulan lalu"), "users"),
      statCard("Kunjungan hari ini", String(patients.filter((patient) => patient.date.startsWith("Hari ini")).length), "Catatan kunjungan terbaru", "calendar"),
      statCard("Sedang ditangani", String(patients.filter((patient) => patient.status === "Aktif").length), "Pasien dengan status aktif", "activity"),
      statCard("Selesai ditangani", String(patients.filter((patient) => patient.status === "Selesai").length), "Catatan telah diselesaikan", "check"),
    ),
  );
  const recent = node("section", {},
    node("div", { className: "section-heading" },
      node("div", {}, node("h3", { text: "Pasien terbaru" }), node("p", { text: "Data kunjungan yang baru ditambahkan" })),
      node("button", { className: "text-button", type: "button", onClick: () => showPage("patients") }, "Lihat semua"),
    ),
    node("div", { className: "panel" },
      node("div", { className: "table-wrap" }, patientTable(patients.slice(0, 4))),
    ),
  );
  content.replaceChildren(welcome, stats, recent, node("div", { className: "demo-note", text: "Mode demonstrasi • Data tidak disimpan setelah halaman ditutup" }));
}

function renderPatients(search = "") {
  const term = search.trim().toLocaleLowerCase("id");
  const filtered = patients.filter((patient) => `${patient.name} ${patient.nik} ${patient.phone} ${patient.complaint}`.toLocaleLowerCase("id").includes(term));
  const toolbar = node("div", { className: "page-toolbar" },
    node("div", {}, node("h2", { text: "Data Pasien" }), node("p", { text: "Kelola dan tinjau catatan pasien Anda." })),
    node("div", { className: "toolbar-actions" },
      node("label", { className: "search-box" }, icon("search"), node("input", { type: "search", placeholder: "Cari nama pasien...", "aria-label": "Cari pasien", value: search })),
      node("button", { className: "button-primary", type: "button", onClick: openPatientForm }, icon("plus"), "Tambah pasien"),
    ),
  );
  const searchInput = toolbar.querySelector("input");
  searchInput.addEventListener("input", () => {
    const value = searchInput.value;
    const cursor = searchInput.selectionStart;
    renderPatients(value);
    const replacement = content.querySelector(".search-box input");
    replacement.focus();
    replacement.setSelectionRange(cursor, cursor);
  });
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      searchInput.value = "";
      renderPatients();
      content.querySelector(".search-box input").focus();
    }
  });
  content.replaceChildren(
    toolbar,
    node("div", { className: "panel" },
      node("div", { className: "panel-header" },
        node("div", {}, node("h3", { className: "panel-title", text: "Semua pasien" }), node("p", { className: "panel-subtitle", text: `${filtered.length} catatan pasien` })),
      ),
      node("div", { className: "table-wrap" }, patientTable(filtered)),
    ),
    node("div", { className: "demo-note", text: "Mode demonstrasi • Data tidak disimpan setelah halaman ditutup" }),
  );
}

function renderPage() {
  if (currentPage === "home") renderHome();
  else renderPatients();
}

function showToast(message) {
  document.querySelector(".toast")?.remove();
  clearTimeout(toastTimer);
  const toast = node("div", { className: "toast", role: "status", text: message });
  document.body.append(toast);
  toastTimer = setTimeout(() => toast.remove(), 2800);
}

function closeModal() {
  document.querySelector(".modal-backdrop")?.remove();
  document.removeEventListener("keydown", handleModalKeydown);
}

function handleModalKeydown(event) {
  if (event.key === "Escape") closeModal();
}

function openModal(titleText, subtitle, body) {
  closeModal();
  const backdrop = node("div", { className: "modal-backdrop", onClick: (event) => { if (event.target === backdrop) closeModal(); } });
  const modal = node("section", { className: "modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "modal-title" },
    node("div", { className: "modal-header" },
      node("div", {}, node("h2", { id: "modal-title", text: titleText }), node("p", { text: subtitle })),
      node("button", { className: "close-button", type: "button", "aria-label": "Tutup", onClick: closeModal }, icon("close")),
    ),
    body,
  );
  backdrop.append(modal);
  document.body.append(backdrop);
  document.addEventListener("keydown", handleModalKeydown);
  modal.querySelector("input, button")?.focus();
}

function openPatientForm() {
  const form = node("form", { className: "patient-form" });
  const fields = node("div", { className: "form-grid" });
  const field = (labelText, control, full = false) => node("div", { className: `form-field${full ? " full" : ""}` },
    node("label", { for: control.id, text: labelText }),
    control,
  );
  const nameInput = node("input", { id: "patient-name", name: "name", type: "text", placeholder: "Nama lengkap pasien", required: "", autocomplete: "name" });
  const nikInput = node("input", { id: "patient-nik", name: "nik", type: "text", placeholder: "16 digit NIK", inputmode: "numeric", maxlength: "16", required: "" });
  const birthInput = node("input", { id: "patient-birth", name: "birth", type: "date", required: "" });
  const genderInput = node("select", { id: "patient-gender", name: "gender", required: "" },
    node("option", { value: "", disabled: "", selected: "", text: "Pilih jenis kelamin" }),
    node("option", { value: "Perempuan", text: "Perempuan" }),
    node("option", { value: "Laki-laki", text: "Laki-laki" }),
  );
  const phoneInput = node("input", { id: "patient-phone", name: "phone", type: "tel", placeholder: "08xx xxxx xxxx", autocomplete: "tel", required: "" });
  const statusInput = node("select", { id: "patient-status", name: "status" },
    node("option", { value: "Aktif", text: "Aktif" }),
    node("option", { value: "Menunggu", text: "Menunggu" }),
    node("option", { value: "Selesai", text: "Selesai" }),
  );
  const addressInput = node("input", { id: "patient-address", name: "address", type: "text", placeholder: "Kota atau alamat singkat", autocomplete: "street-address" });
  const complaintInput = node("textarea", { id: "patient-complaint", name: "complaint", placeholder: "Ringkasan keluhan atau tujuan kunjungan" });
  fields.append(
    field("Nama lengkap *", nameInput),
    field("NIK *", nikInput),
    field("Tanggal lahir *", birthInput),
    field("Jenis kelamin *", genderInput),
    field("Nomor telepon *", phoneInput),
    field("Status kunjungan", statusInput),
    field("Alamat", addressInput, true),
    field("Keluhan / tujuan kunjungan", complaintInput, true),
  );
  form.append(
    fields,
    node("div", { className: "form-actions" },
      node("button", { className: "button-secondary", type: "button", onClick: closeModal }, "Batal"),
      node("button", { className: "button-primary", type: "submit" }, icon("check"), "Simpan data"),
    ),
  );
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const nik = String(data.get("nik")).trim();
    if (!/^\d{16}$/.test(nik)) {
      nikInput.setCustomValidity("NIK harus terdiri dari 16 angka.");
      nikInput.reportValidity();
      nikInput.addEventListener("input", () => nikInput.setCustomValidity(""), { once: true });
      return;
    }
    const date = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(new Date());
    patients.unshift({
      id: Date.now(),
      name: String(data.get("name")).trim(),
      nik: `${"•".repeat(4)} •••• ${nik.slice(-4)}`,
      birth: formatBirth(String(data.get("birth"))),
      gender: String(data.get("gender")),
      phone: String(data.get("phone")).trim(),
      address: String(data.get("address")).trim() || "—",
      complaint: String(data.get("complaint")).trim() || "—",
      status: String(data.get("status")),
      date: `Hari ini, ${new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" }).format(new Date())}`,
      created: date,
    });
    closeModal();
    renderPage();
    showToast("Data pasien berhasil ditambahkan.");
  });
  openModal("Tambah data pasien", "Lengkapi informasi dasar pasien di bawah ini.", form);
}

function formatBirth(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${value}T00:00:00`));
}

function showDetails(patient) {
  const details = [
    ["Nama lengkap", patient.name],
    ["NIK", patient.nik],
    ["Tanggal lahir", patient.birth],
    ["Jenis kelamin", patient.gender],
    ["Nomor telepon", patient.phone],
    ["Alamat", patient.address],
    ["Keluhan / tujuan", patient.complaint],
    ["Status kunjungan", patient.status],
  ];
  const list = node("div", { className: "detail-list" });
  for (const [label, value] of details) {
    list.append(node("div", { className: "detail-item" }, node("span", { text: label }), node("strong", { text: value })));
  }
  openModal("Detail pasien", `Catatan kunjungan • ${patient.date}`, list);
}

renderPage();
