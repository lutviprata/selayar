"use strict";
const $ = (s) => document.querySelector(s);
const E = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const IC = {
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6"/>',
  heart:
    '<path d="M3.5 12.3 8.4 17l3.6 3.4 3.6-3.4 4.9-4.7a5.4 5.4 0 0 0-7.6-7.6L12 5.9l-.9-1.2a5.4 5.4 0 0 0-7.6 7.6Z"/><path d="M3 11h5l2-4 3 8 2-4h6"/>',
  dashboard:
    '<rect x="3" y="3" width="7" height="8" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/>',
  users:
    '<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 4a3.4 3.4 0 0 1 0 6m5 10v-2a6 6 0 0 0-4-5.6"/>',
  queue:
    '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="2.5" cy="6" r=".5"/><circle cx="2.5" cy="12" r=".5"/><circle cx="2.5" cy="18" r=".5"/>',
  exam: '<path d="M8 3h8v4H8zM6 5H4v16h16V5h-2M8 12h8M12 10v4M8 17h9"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>',
  ref: '<path d="M3 7h15l-4-4m4 4-4 4m7 6H6l4-4m-4 4 4 4"/>',
  sync: '<path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/>',
  chart: '<path d="M3 3v18h18M7 16v-5M12 16V7M17 16v-8"/>',
  audit: '<path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/>',
  building: '<path d="M3 21h18M5 21V7h14v14M9 7V3h6v4M9 11h2m2 0h2M9 15h2m2 0h2M10 21v-3h4v3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  alert: '<path d="M12 3 2 20h20L12 3Zm0 5v5m0 4h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  edit: '<path d="m4 16 12-12 4 4L8 20H4v-4Zm10-10 4 4"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  wifi: '<path d="M3 8a15 15 0 0 1 18 0M6 12a10 10 0 0 1 12 0M9 16a5 5 0 0 1 6 0M12 20h.01"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
};
function ic(name) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (IC[name] || IC.file) +
    "</svg>"
  );
}
$("#brand-mark").innerHTML = ic("heart");
const POLIS = ["Poli Umum", "Poli Gigi", "Poli Anak", "Poli Penyakit Dalam", "Poli KIA"];
const PAY = ["JKN", "Mandiri", "Asuransi swasta"];
const ROLES = {
  Admin: "Akses seluruh modul",
  "Petugas loket": "Pendaftaran dan antrean",
  "Dokter puskesmas": "Pemeriksaan dan rujukan",
  "Petugas sinkronisasi": "Pengiriman data",
  "Dokter RSUD": "Rekam rujukan yang diterima",
};
const NAV = [
  ["dashboard", "Dashboard", "dashboard"],
  ["patients", "Registrasi pasien", "users"],
  ["queue", "Antrean layanan", "queue"],
  ["exam", "Pemeriksaan", "exam"],
  ["records", "Rekam medis", "file"],
  ["referrals", "Rujukan", "ref"],
  ["sync", "Sinkronisasi", "sync"],
  ["reports", "Pelaporan", "chart"],
  ["audit", "Riwayat aktivitas", "audit"],
];
const ACCESS = {
  Admin: NAV.map((n) => n[0]),
  "Petugas loket": ["dashboard", "patients", "queue"],
  "Dokter puskesmas": ["dashboard", "queue", "exam", "records", "referrals"],
  "Petugas sinkronisasi": ["dashboard", "sync", "referrals"],
  "Dokter RSUD": ["dashboard", "records"],
};
const today = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
const time = (v) =>
  v
    ? new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Makassar",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(v)) + " WITA"
    : "—";
const date = (v) =>
  v
    ? new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Makassar",
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(v.length === 10 ? v + "T00:00:00+08:00" : v))
    : "—";
const ts = () => new Date().toISOString();
const age = (v) => {
  if (!v) return "—";
  const t = new Date(),
    d = new Date(v + "T00:00:00");
  return Math.max(
    0,
    t.getFullYear() -
      d.getFullYear() -
      (t.getMonth() < d.getMonth() || (t.getMonth() === d.getMonth() && t.getDate() < d.getDate()) ? 1 : 0),
  );
};
const initial = (n) =>
  String(n)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");
const numid = (prefix, number) => prefix + String(number).padStart(5, "0");
let db;
try {
  const raw = localStorage.getItem(storageKey);
  db = raw ? JSON.parse(raw) : seed();
  if (!db.seq || !db.patients || !db.visits || !db.refs || !db.audit) db = seed();
} catch (e) {
  db = seed();
}
let page = "dashboard",
  selectedPatient = null,
  selectedVisit = null,
  selectedRef = null,
  searchPatients = "",
  filterPatient = "Semua",
  filterQueue = "Semua",
  searchQueue = "",
  searchRef = "",
  filterRef = "Semua",
  searchRecord = "",
  recordFacility = "Puskesmas",
  searchAudit = "",
  filterAudit = "Semua",
  reportPeriod = "Semua";
let toastTimer;
function toast(msg, err = false) {
  let t = $("#toast");
  t.textContent = msg;
  t.className = "toast show" + (err ? " error" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.className = "toast"), 4000);
}
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(db));
    return true;
  } catch (e) {
    toast("Penyimpanan browser tidak tersedia; data hanya bertahan selama halaman terbuka.", true);
    return false;
  }
}
function log(action, detail) {
  db.audit.unshift({ id: ++db.seq.audit, date: ts(), role: db.role, action, detail });
  db.audit = db.audit.slice(0, 500);
}
const getPatient = (id) => db.patients.find((p) => p.id === id);
const getVisit = (id) => db.visits.find((v) => v.id === id);
const getRef = (id) => db.refs.find((r) => r.id === id);
const patientMatch = (p, q) =>
  p && [p.name, p.id, p.nik].some((s) => String(s).toLowerCase().includes(q.trim().toLowerCase()));
function pill(text, type = "gray") {
  return '<span class="pill ' + type + '">' + E(text) + "</span>";
}
function statePill(t) {
  return pill(
    t,
    {
      Terkirim: "green",
      Selesai: "green",
      Antrean: "amber",
      Menunggu: "amber",
      Diperiksa: "blue",
      Gagal: "red",
      Konflik: "red",
    }[t] || "gray",
  );
}
const btn = (text, act, icon = "", style = "", attrs = "") =>
  '<button type="button" class="btn ' +
  style +
  '" data-action="' +
  E(act) +
  '" ' +
  attrs +
  ">" +
  (icon ? ic(icon) : "") +
  E(text) +
  "</button>";
const opts = (xs, v) =>
  xs.map((x) => "<option " + (x === v ? "selected" : "") + ">" + E(x) + "</option>").join("");
const empty = (text) => '<div class="empty">' + ic("file") + E(text) + "</div>";
const info = (text, style = "") =>
  '<div class="info ' + style + '">' + ic(style ? "alert" : "info") + "<span>" + E(text) + "</span></div>";
const fld = (label, name, markup, full = false) =>
  '<div class="field ' +
  (full ? "full" : "") +
  '"><label for="' +
  E(name) +
  '">' +
  E(label) +
  "</label>" +
  markup +
  "</div>";
const input = (name, value = "", type = "text", attr = "") =>
  '<input id="' +
  E(name) +
  '" name="' +
  E(name) +
  '" type="' +
  E(type) +
  '" value="' +
  E(value) +
  '" ' +
  attr +
  ">";
const select = (name, values, val, attrs = "") =>
  '<select id="' + E(name) + '" name="' + E(name) + '" ' + attrs + ">" + opts(values, val) + "</select>";
const textarea = (name, val = "", attr = "") =>
  '<textarea id="' + E(name) + '" name="' + E(name) + '" ' + attr + ">" + E(val) + "</textarea>";
const dataItem = (label, val) =>
  '<div class="detail-item"><span>' + E(label) + "</span><b>" + E(val || "—") + "</b></div>";
const rowPerson = (p) =>
  p
    ? '<div class="patient-line"><span class="avatar">' +
      E(initial(p.name)) +
      "</span><div><strong>" +
      E(p.name) +
      "</strong><small>" +
      E(p.id) +
      "</small></div></div>"
    : "—";
const qfield = (id, value, placeholder) =>
  '<div class="searchbox">' +
  ic("search") +
  '<input id="' +
  id +
  '" type="search" value="' +
  E(value) +
  '" placeholder="' +
  E(placeholder) +
  '" aria-label="' +
  E(placeholder) +
  '"></div>';
const head = (title, desc, actions = "") =>
  '<div class="heading"><div><h1>' +
  E(title) +
  "</h1><p>" +
  E(desc) +
  '</p></div><div class="heading-actions">' +
  actions +
  "</div></div>";
const panel = (title, body, actions = "") =>
  '<div class="panel"><div class="panel-head"><h2>' +
  E(title) +
  "</h2>" +
  actions +
  "</div>" +
  body +
  "</div>";
function table(cols, rows) {
  return (
    '<div class="table-wrap"><table><thead><tr>' +
    cols.map((c) => "<th>" + E(c) + "</th>").join("") +
    "</tr></thead><tbody>" +
    rows.join("") +
    "</tbody></table></div>"
  );
}
function renderNav() {
  let accessible = ACCESS[db.role] || ACCESS.Admin;
  $("#nav").innerHTML = NAV.map(([id, label, icon]) =>
    accessible.includes(id)
      ? '<button class="nav-btn ' +
        (page === id ? "active" : "") +
        '" data-nav="' +
        id +
        '" ' +
        (page === id ? 'aria-current="page"' : "") +
        ">" +
        ic(icon) +
        "<span>" +
        label +
        "</span>" +
        (id === "sync" && db.refs.filter((r) => r.status !== "Terkirim").length
          ? '<span class="nav-count">' + db.refs.filter((r) => r.status !== "Terkirim").length + "</span>"
          : "") +
        "</button>"
      : "",
  ).join("");
}
function renderTop() {
  const rs = db.role === "Dokter RSUD" || (page === "records" && recordFacility === "RSUD");
  $("#topbar").innerHTML =
    '<div class="facility">' +
    ic("building") +
    "<div><strong>" +
    (rs ? "RSUD Selayar" : "Puskesmas Pulau Jampea") +
    '</strong><small>Sistem Registrasi dan Rekam Medis Elektronik</small></div></div><div class="top-right"><span class="badge-demo" title="Data fiktif; bukan sistem fasilitas kesehatan yang sebenarnya">DEMO</span><span class="clock" id="clock"></span><button type="button" data-action="toggle-online" class="role-choice" aria-label="Ubah koneksi simulasi">' +
    ic("wifi") +
    '<span class="pill ' +
    (db.online ? "green" : "amber") +
    '"><i class="dot"></i>' +
    (db.online ? "Terhubung" : "Luring") +
    '</span></button><button class="role-choice" data-action="change-role">' +
    ic("user") +
    E(db.role) +
    " ▾</button></div>";
  updateClock();
}
function updateClock() {
  let c = $("#clock");
  if (c) c.textContent = time(ts());
}
setInterval(updateClock, 15000);
function go(p) {
  if (!(ACCESS[db.role] || ACCESS.Admin).includes(p)) {
    toast("Menu tidak tersedia pada peran ini.", true);
    return;
  }
  page = p;
  if (p === "records" && db.role === "Dokter RSUD") recordFacility = "RSUD";
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}
function render() {
  if (!(ACCESS[db.role] || ACCESS.Admin).includes(page)) page = "dashboard";
  renderNav();
  renderTop();
  let functions = {
    dashboard: dashboard,
    patients: patientsPage,
    queue: queuePage,
    exam: examPage,
    records: recordsPage,
    referrals: referralsPage,
    sync: syncPage,
    reports: reportsPage,
    audit: auditPage,
  };
  $("#content").innerHTML = functions[page]();
}
function setSearch(id, value) {
  let el = $("#" + id);
  if (el) {
    el.value = value;
    el.focus();
    try {
      el.setSelectionRange(value.length, value.length);
    } catch (e) {}
  }
}
function modal(title, description, body) {
  const m = $("#modal");
  m.innerHTML =
    '<div class="between"><h2>' +
    E(title) +
    '</h2><button class="close" data-action="close-modal" type="button" aria-label="Tutup">×</button></div><p class="sub">' +
    E(description) +
    "</p>" +
    body;
  if (!m.open) m.showModal();
}
function closeModal() {
  if ($("#modal").open) $("#modal").close();
}
function saveChange(action, detail, msg) {
  log(action, detail);
  let ok = persist();
  closeModal();
  render();
  if (ok) toast(msg);
}
function checkAccess(...roles) {
  return roles.includes(db.role) || db.role === "Admin";
}
function metric(label, value, desc, icon) {
  return (
    '<div class="panel metric"><div class="metric-top"><span>' +
    E(label) +
    '</span><span class="metric-icon">' +
    ic(icon) +
    '</span></div><div class="metric-value">' +
    E(value) +
    '</div><div class="metric-bottom">' +
    E(desc) +
    "</div></div>"
  );
}
function activityList(n = 6) {
  return db.audit.length
    ? '<div class="activity">' +
        db.audit
          .slice(0, n)
          .map(
            (a) =>
              '<div class="activity-item"><span class="activity-dot">' +
              ic(
                a.action.includes("Sinkronisasi")
                  ? "sync"
                  : a.action.includes("Pemeriksaan")
                    ? "exam"
                    : "file",
              ) +
              "</span><div><strong>" +
              E(a.action) +
              "</strong><small>" +
              E(a.detail) +
              "</small><small>" +
              E(date(a.date)) +
              " · " +
              E(time(a.date)) +
              " · " +
              E(a.role) +
              "</small></div></div>",
          )
          .join("") +
        "</div>"
    : empty("Belum ada aktivitas.");
}
function bars(visits) {
  const max = Math.max(1, ...POLIS.map((p) => visits.filter((v) => v.poli === p).length));
  return POLIS.map((p) => {
    const n = visits.filter((v) => v.poli === p).length;
    return (
      '<div class="bar-row"><span>' +
      E(p) +
      '</span><div class="bar-track" role="img" aria-label="' +
      E(p) +
      ": " +
      n +
      '"><div class="bar-fill" style="width:' +
      (n / max) * 100 +
      '%"></div></div><b>' +
      n +
      "</b></div>"
    );
  }).join("");
}
function dashboard() {
  if (db.role === "Dokter RSUD") {
    const sent = db.refs.filter((r) => r.status === "Terkirim");
    return (
      head(
        "Dashboard RSUD Selayar",
        "Rekam medis dan rujukan dari fasilitas pengirim.",
        btn("Buka rekam medis", "open-rs", "file"),
      ) +
      '<div class="grid four">' +
      metric("Rujukan diterima", sent.length, "Total paket terkirim", "ref") +
      metric("Pasien diterima", new Set(sent.map((r) => r.patient)).size, "Identitas dalam paket", "users") +
      metric("Kunjungan diterima", new Set(sent.map((r) => r.visit)).size, "Catatan pemeriksaan", "exam") +
      metric("Koneksi", db.online ? "Aktif" : "Luring", "Status simulasi", "wifi") +
      '</div><div class="spacer"></div>' +
      panel(
        "Rujukan masuk",
        sent.length
          ? table(
              ["Rujukan", "Pasien", "Poli", "Status"],
              sent.map(
                (r) =>
                  "<tr><td>" +
                  E(r.id) +
                  "</td><td>" +
                  rowPerson(r.packet?.patient) +
                  "</td><td>" +
                  E(r.poli) +
                  "</td><td>" +
                  statePill(r.status) +
                  "</td></tr>",
              ),
            )
          : empty("Belum ada rujukan yang diterima."),
      )
    );
  }
  const waits = db.visits.filter((v) => v.status !== "Selesai").length,
    sent = db.refs.filter((r) => r.status === "Terkirim").length;
  const actions =
    (ACCESS[db.role].includes("patients") ? btn("Tambah pasien", "new-patient", "plus") : "") +
    (ACCESS[db.role].includes("sync") ? btn("Sinkronisasi", "go-sync", "sync", "secondary") : "");
  return (
    head("Dashboard pelayanan", "Pantau registrasi, antrean, pemeriksaan dan rujukan antarpulau.", actions) +
    '<div class="grid four">' +
    metric(
      "Pasien terdaftar",
      db.patients.length,
      db.patients.filter((p) => !p.archived).length +
        " aktif · " +
        db.patients.filter((p) => p.archived).length +
        " diarsipkan",
      "users",
    ) +
    metric(
      "Total kunjungan",
      db.visits.length,
      db.visits.filter((v) => v.status === "Selesai").length + " selesai diperiksa",
      "exam",
    ) +
    metric("Antrean aktif", waits, "Menunggu atau sedang diperiksa", "queue") +
    metric("Rujukan tertunda", db.refs.length - sent, sent + " rujukan terkirim", "ref") +
    '</div><div class="spacer"></div><div class="grid split">' +
    panel("Kunjungan berdasarkan poli", bars(db.visits)) +
    panel(
      "Status pengiriman",
      '<div class="grid two">' +
        metric("Terkirim", sent, "Paket diterima", "check") +
        metric("Tertunda", db.refs.length - sent, "Paket tersimpan lokal", "clock") +
        '</div><div class="spacer"></div>' +
        info(
          db.online
            ? "Koneksi simulasi aktif. Data antrean dapat dikirim."
            : "Mode luring: data pelayanan tersimpan pada browser.",
        ),
    ) +
    '</div><div class="spacer"></div><div class="grid split">' +
    panel(
      "Antrean terbaru",
      db.visits.length
        ? table(
            ["Kunjungan", "Pasien", "Poli", "Status"],
            [...db.visits]
              .reverse()
              .slice(0, 6)
              .map(
                (v) =>
                  "<tr><td>" +
                  E(v.id) +
                  "</td><td>" +
                  rowPerson(getPatient(v.patient)) +
                  "</td><td>" +
                  E(v.poli) +
                  "</td><td>" +
                  statePill(v.status) +
                  "</td></tr>",
              ),
          )
        : empty("Belum ada antrean."),
    ) +
    panel("Aktivitas terbaru", activityList()) +
    "</div>"
  );
}
function patientForm(id) {
  const p = id ? getPatient(id) : null;
  if (id && !p) return toast("Data pasien tidak ditemukan.", true);
  modal(
    p ? "Edit identitas pasien" : "Tambah pasien baru",
    "Gunakan identitas fiktif dengan NIK dummy yang diawali 0000.",
    '<form id="patient-form" data-form="patient" data-id="' +
      E(id || "") +
      '"><div class="formgrid">' +
      fld("Nama pasien *", "p-name", input("p-name", p?.name || "", "text", 'required maxlength="100"')) +
      fld(
        "NIK dummy *",
        "p-nik",
        input(
          "p-nik",
          p?.nik || "",
          "text",
          'required pattern="0000[0-9]{12}" inputmode="numeric" maxlength="16" placeholder="0000000000000000"',
        ),
      ) +
      fld("Jenis kelamin *", "p-sex", select("p-sex", ["Perempuan", "Laki-laki"], p?.sex || "Perempuan")) +
      fld(
        "Tanggal lahir *",
        "p-dob",
        input("p-dob", p?.dob || "", "date", 'required max="' + today() + '"'),
      ) +
      fld("Alamat fiktif", "p-address", input("p-address", p?.address || "", "text", 'maxlength="160"')) +
      fld(
        "Riwayat alergi",
        "p-allergy",
        input("p-allergy", p?.allergy || "Belum dicatat", "text", 'maxlength="120"'),
      ) +
      '</div><div id="form-error" class="error-msg" role="alert"></div><div class="form-footer">' +
      btn("Batal", "close-modal", "", "secondary") +
      '<button class="btn" type="submit">' +
      ic("check") +
      "Simpan pasien</button></div></form>",
  );
}
function patientDetail(p) {
  return p
    ? '<div class="row"><span class="avatar large">' +
        E(initial(p.name)) +
        '</span><div><h2 style="margin:0">' +
        E(p.name) +
        '</h2><span class="muted small">' +
        E(p.id) +
        " · " +
        E(p.sex) +
        " · " +
        age(p.dob) +
        ' tahun</span></div></div><div class="detail-grid">' +
        dataItem("NIK", p.nik) +
        dataItem("Tanggal lahir", date(p.dob)) +
        dataItem("Alamat", p.address) +
        dataItem("Alergi", p.allergy) +
        dataItem("Status pasien", p.archived ? "Diarsipkan" : "Aktif") +
        "</div>"
    : empty("Pilih pasien dari daftar untuk melihat identitas.");
}
function patientsPage() {
  let patients = db.patients.filter(
      (p) =>
        patientMatch(p, searchPatients) &&
        (filterPatient === "Semua" ||
          (filterPatient === "Aktif" && !p.archived) ||
          (filterPatient === "Diarsipkan" && p.archived)),
    ),
    sel = getPatient(selectedPatient);
  let actions =
    btn("Tambah pasien", "new-patient", "plus") +
    (db.role === "Admin" ? btn("Reset data demo", "reset-demo", "sync", "secondary") : "");
  let controls = sel
    ? '<div class="spacer"></div><div class="row">' +
      (sel.archived
        ? btn("Aktifkan kembali", "archive-patient", "check", "secondary", 'data-id="' + E(sel.id) + '"')
        : btn("Edit data", "edit-patient", "edit", "secondary", 'data-id="' + E(sel.id) + '"') +
          btn("Daftar kunjungan", "book-visit", "plus", "", 'data-id="' + E(sel.id) + '"') +
          btn("Arsipkan pasien", "archive-patient", "file", "secondary", 'data-id="' + E(sel.id) + '"')) +
      (db.role === "Admin"
        ? btn("Hapus pasien", "delete-patient", "trash", "danger", 'data-id="' + E(sel.id) + '"')
        : "") +
      "</div>"
    : "";
  return (
    head("Registrasi pasien", "Kelola identitas pasien fiktif dan buat kunjungan baru.", actions) +
    '<div class="grid split">' +
    panel(
      "Daftar pasien",
      '<div class="toolbar"><div class="searchbar">' +
        qfield("patient-search", searchPatients, "Cari NIK, nomor RM, atau nama") +
        '</div><select id="patient-filter" class="compact" aria-label="Status pasien">' +
        opts(["Semua", "Aktif", "Diarsipkan"], filterPatient) +
        "</select>" +
        pill(patients.length + " pasien", "blue") +
        "</div>" +
        (patients.length
          ? table(
              ["Pasien", "NIK dummy", "Tgl lahir", "Status", "Aksi"],
              patients.map(
                (p) =>
                  '<tr class="' +
                  (selectedPatient === p.id ? "selected-row" : "") +
                  '"><td>' +
                  rowPerson(p) +
                  '</td><td class="monospace">' +
                  E(p.nik) +
                  "</td><td>" +
                  E(date(p.dob)) +
                  "</td><td>" +
                  pill(p.archived ? "Diarsipkan" : "Aktif", p.archived ? "gray" : "green") +
                  "</td><td>" +
                  btn("Pilih", "pick-patient", "eye", "sm secondary", 'data-id="' + E(p.id) + '"') +
                  "</td></tr>",
              ),
            )
          : empty("Pasien tidak ditemukan.")),
    ) +
    panel(
      "Identitas pasien",
      patientDetail(sel) +
        (sel?.archived
          ? '<div class="spacer"></div>' +
            info(
              "Pasien diarsipkan; riwayat medis tetap tersedia. Aktifkan kembali sebelum membuat kunjungan baru.",
              "warn",
            )
          : "") +
        controls,
    ) +
    "</div>"
  );
}
function patientRelated(id) {
  return { visits: db.visits.filter((v) => v.patient === id), refs: db.refs.filter((r) => r.patient === id) };
}
function archivePatient(id) {
  if (!checkAccess("Petugas loket")) return toast("Akses ditolak.", true);
  const p = getPatient(id);
  if (!p) return toast("Pasien tidak ditemukan.", true);
  if (!p.archived && patientRelated(id).visits.some((v) => v.status !== "Selesai"))
    return toast("Selesaikan seluruh antrean aktif pasien sebelum mengarsipkan.", true);
  const restore = !!p.archived;
  modal(
    restore ? "Aktifkan kembali pasien" : "Arsipkan pasien",
    p.name + " · " + p.id,
    info(
      restore
        ? "Pasien kembali aktif dan dapat didaftarkan ke kunjungan baru."
        : "Arsip tidak menghapus identitas, kunjungan, pemeriksaan, atau rujukan. Pasien tidak dapat didaftarkan ke kunjungan baru sampai diaktifkan kembali.",
      "warn",
    ) +
      '<div class="form-footer">' +
      btn("Batal", "close-modal", "", "secondary") +
      btn(
        restore ? "Aktifkan kembali" : "Arsipkan pasien",
        "confirm-archive",
        restore ? "check" : "file",
        "",
        'data-id="' + E(p.id) + '"',
      ) +
      "</div>",
  );
}
function deletePatient(id) {
  if (db.role !== "Admin") return toast("Hanya Admin yang dapat menghapus data demo.", true);
  const p = getPatient(id);
  if (!p) return toast("Pasien tidak ditemukan.", true);
  if (!/^0000[0-9]{12}$/.test(p.nik)) return toast("Hanya data dengan NIK dummy yang dapat dihapus.", true);
  const related = patientRelated(id);
  modal(
    "Hapus data pasien",
    p.name + " · " + p.id,
    info(
      "Penghapusan permanen data contoh akan menghapus identitas, " +
        related.visits.length +
        " kunjungan, dan " +
        related.refs.length +
        " rujukan terkait termasuk paket RSUD yang diterima. Riwayat aktivitas tetap dicatat. Gunakan arsip jika ingin mempertahankan rekam medis.",
      "danger",
    ) +
      '<div class="spacer"></div><form data-form="delete-patient" data-id="' +
      E(p.id) +
      '">' +
      fld(
        "Ketik HAPUS untuk konfirmasi",
        "delete-confirm",
        input("delete-confirm", "", "text", 'required placeholder="HAPUS" autocomplete="off"'),
      ) +
      '<div id="form-error" class="error-msg" role="alert"></div><div class="form-footer">' +
      btn("Batal", "close-modal", "", "secondary") +
      '<button type="submit" class="btn danger">' +
      ic("trash") +
      "Hapus permanen</button></div></form>",
  );
}
function resetDemo() {
  if (db.role !== "Admin") return toast("Hanya Admin yang dapat mereset data demo.", true);
  modal(
    "Kembalikan data awal",
    "Reset berlaku hanya pada browser dan perangkat ini.",
    info(
      "Semua data tambahan dan perubahan lokal akan dihapus, termasuk identitas, kunjungan, pemeriksaan, rujukan, dan riwayat aktivitas tambahan. Enam pasien contoh awal, lima kunjungan dan dua rujukan akan dikembalikan.",
      "danger",
    ) +
      '<div class="spacer"></div><form data-form="reset-demo">' +
      fld(
        "Ketik RESET untuk konfirmasi",
        "reset-confirm",
        input("reset-confirm", "", "text", 'required placeholder="RESET" autocomplete="off"'),
      ) +
      '<div id="form-error" class="error-msg" role="alert"></div><div class="form-footer">' +
      btn("Batal", "close-modal", "", "secondary") +
      '<button type="submit" class="btn danger">' +
      ic("sync") +
      "Reset data</button></div></form>",
  );
}
function visitForm(id) {
  const p = getPatient(id);
  if (!p) return toast("Pilih pasien dari daftar.", true);
  if (p.archived) return toast("Pasien diarsipkan. Aktifkan kembali sebelum membuat kunjungan.", true);
  modal(
    "Kunjungan baru",
    p.name + " · " + p.id,
    '<form data-form="visit" data-id="' +
      E(id) +
      '"><div class="formgrid">' +
      fld("Poli tujuan *", "v-poli", select("v-poli", POLIS, POLIS[0])) +
      fld("Cara pembayaran *", "v-pay", select("v-pay", PAY, PAY[0])) +
      '</div><div class="spacer"></div>' +
      info("Kunjungan akan disimpan ke antrean lokal, termasuk saat koneksi luring.") +
      '<div class="form-footer">' +
      btn("Batal", "close-modal", "", "secondary") +
      '<button type="submit" class="btn">' +
      ic("check") +
      "Simpan kunjungan</button></div></form>",
  );
}
function queuePage() {
  const rows = db.visits.filter(
    (v) =>
      (filterQueue === "Semua" || v.status === filterQueue) &&
      (!searchQueue ||
        patientMatch(getPatient(v.patient), searchQueue) ||
        v.id.toLowerCase().includes(searchQueue.toLowerCase())),
  );
  return (
    head(
      "Antrean layanan",
      "Kelola urutan pasien dan pantau proses pemeriksaan.",
      checkAccess("Petugas loket") ? btn("Registrasi kunjungan", "go-patients", "plus") : "",
    ) +
    '<div class="grid four">' +
    metric("Seluruh kunjungan", db.visits.length, "Tersimpan lokal", "queue") +
    metric("Menunggu", db.visits.filter((v) => v.status === "Menunggu").length, "Belum diperiksa", "clock") +
    metric("Diperiksa", db.visits.filter((v) => v.status === "Diperiksa").length, "Dalam pelayanan", "exam") +
    metric(
      "Selesai",
      db.visits.filter((v) => v.status === "Selesai").length,
      "Pemeriksaan tersimpan",
      "check",
    ) +
    '</div><div class="spacer"></div>' +
    panel(
      "Daftar antrean",
      '<div class="toolbar"><div class="searchbar">' +
        qfield("queue-search", searchQueue, "Cari pasien atau nomor kunjungan") +
        '</div><select class="compact" id="queue-filter" aria-label="Status antrean">' +
        opts(["Semua", "Menunggu", "Diperiksa", "Selesai"], filterQueue) +
        "</select></div>" +
        (rows.length
          ? table(
              ["No. Kunjungan", "Pasien", "Poli", "Pembayaran", "Waktu", "Status", "Aksi"],
              rows.map(
                (v) =>
                  "<tr><td><b>" +
                  E(v.id) +
                  "</b></td><td>" +
                  rowPerson(getPatient(v.patient)) +
                  "</td><td>" +
                  E(v.poli) +
                  "</td><td>" +
                  E(v.pay) +
                  "</td><td>" +
                  E(date(v.date)) +
                  '<br><span class="small muted">' +
                  E(time(v.date)) +
                  "</span></td><td>" +
                  statePill(v.status) +
                  "</td><td>" +
                  (checkAccess("Dokter puskesmas")
                    ? btn(
                        v.status === "Selesai" ? "Lihat pemeriksaan" : "Periksa",
                        "open-exam",
                        "exam",
                        "sm " + (v.status === "Selesai" ? "secondary" : ""),
                        'data-id="' + E(v.id) + '"',
                      )
                    : pill(v.status === "Selesai" ? "Selesai" : "Menunggu dokter")) +
                  "</td></tr>",
              ),
            )
          : empty("Tidak ada kunjungan yang sesuai.")),
    )
  );
}
function examPage() {
  let visit = getVisit(selectedVisit);
  let p = visit ? getPatient(visit.patient) : null;
  let v = visit?.exam || {};
  let available = db.visits.filter((v) => v.status !== "Selesai");
  const visitChoices = [
    '<option value="">Pilih kunjungan</option>',
    ...db.visits
      .slice()
      .reverse()
      .map(
        (v) =>
          '<option value="' +
          E(v.id) +
          '" ' +
          (selectedVisit === v.id ? "selected" : "") +
          ">" +
          E(v.id + " · " + getPatient(v.patient)?.name + " · " + v.status) +
          "</option>",
      ),
  ].join("");
  return (
    head(
      "Pemeriksaan pasien",
      "Catat hasil pemeriksaan fiktif, tanda vital dan tindak lanjut.",
      btn("Lihat antrean", "go-queue", "queue", "secondary"),
    ) +
    '<div class="grid split">' +
    panel(
      "Kunjungan pemeriksaan",
      '<label for="exam-select">Pilih kunjungan</label><select id="exam-select">' +
        visitChoices +
        '</select><div class="spacer"></div>' +
        patientDetail(p) +
        (visit
          ? '<div class="spacer"></div><div class="between">' +
            statePill(visit.status) +
            '<span class="muted small">' +
            E(visit.poli) +
            " · " +
            E(visit.pay) +
            "</span></div>"
          : '<div class="spacer"></div>' + info(available.length + " kunjungan aktif menunggu pemeriksaan.")),
    ) +
    panel(
      "Hasil pemeriksaan",
      !visit
        ? empty("Pilih kunjungan sebelum mencatat pemeriksaan.")
        : '<form data-form="exam" data-id="' +
            E(visit.id) +
            '"><div class="formgrid">' +
            fld(
              "Anamnesis / keluhan *",
              "ex-complaint",
              textarea("ex-complaint", v.complaint || "", 'required maxlength="700"'),
              true,
            ) +
            fld(
              "Tekanan darah (mmHg)",
              "ex-bp",
              input(
                "ex-bp",
                v.bp || "",
                "text",
                'placeholder="120/80" maxlength="12" pattern="[0-9]{2,3}/[0-9]{2,3}"',
              ),
            ) +
            fld(
              "Nadi (kali/menit)",
              "ex-pulse",
              input("ex-pulse", v.pulse || "", "number", 'min="20" max="300" step="1" placeholder="75"'),
            ) +
            fld(
              "Suhu (°C)",
              "ex-temp",
              input("ex-temp", v.temp || "", "number", 'min="25" max="50" step="0.1"'),
            ) +
            fld(
              "SpO₂ (%)",
              "ex-spo2",
              input("ex-spo2", v.spo2 || "", "number", 'min="0" max="100" step="1"'),
            ) +
            fld(
              "Diagnosis / hasil pemeriksaan *",
              "ex-diagnosis",
              textarea("ex-diagnosis", v.diagnosis || "", 'required maxlength="700"'),
              true,
            ) +
            fld(
              "Tindakan / rencana tindak lanjut *",
              "ex-action",
              textarea("ex-action", v.action || "", 'required maxlength="700"'),
              true,
            ) +
            fld(
              "Alergi",
              "ex-allergy",
              input("ex-allergy", v.allergy || p.allergy || "Belum dicatat", "text", 'maxlength="120"'),
            ) +
            fld(
              "Nama pemeriksa (fiktif)",
              "ex-doctor",
              input("ex-doctor", v.doctor || "Dokter Demo", "text", 'required maxlength="100"'),
            ) +
            '</div><div class="form-footer"><button type="submit" class="btn">' +
            ic("check") +
            "Simpan pemeriksaan</button></div></form>",
    ) +
    "</div>"
  );
}
function vitalHTML(ex) {
  return (
    '<div class="vitals">' +
    [
      ["Tekanan darah", ex?.bp, "mmHg"],
      ["Nadi", ex?.pulse, "/menit"],
      ["Suhu", ex?.temp, "°C"],
      ["SpO₂", ex?.spo2, "%"],
    ]
      .map(
        ([label, n, unit]) =>
          '<div class="vital"><span>' +
          E(label) +
          "</span><b>" +
          E(n || "—") +
          " <span>" +
          E(n ? unit : "") +
          "</span></b></div>",
      )
      .join("") +
    "</div>"
  );
}
function recordVisit(v) {
  return (
    '<div class="record-card"><div class="between"><b>' +
    E(v.id) +
    " · " +
    E(v.poli) +
    "</b>" +
    statePill(v.status) +
    '</div><small class="muted">' +
    E(date(v.date)) +
    " · " +
    E(v.pay) +
    "</small>" +
    (v.exam
      ? "<p><b>Keluhan:</b> " +
        E(v.exam.complaint) +
        "</p>" +
        vitalHTML(v.exam) +
        "<p><b>Diagnosis:</b> " +
        E(v.exam.diagnosis) +
        "</p><p><b>Tindakan:</b> " +
        E(v.exam.action) +
        "</p>" +
        info(
          "Alergi: " + (v.exam.allergy || "Belum dicatat"),
          v.exam.allergy && v.exam.allergy !== "Belum dicatat" ? "warn" : "",
        ) +
        '<p class="small">Pemeriksa: ' +
        E(v.exam.doctor) +
        "</p>"
      : "<p>Belum ada hasil pemeriksaan.</p>") +
    "</div>"
  );
}
function recordsPage() {
  const rs = recordFacility === "RSUD";
  let packets = db.refs.filter((r) => r.status === "Terkirim" && r.packet);
  const pool = rs ? [...new Map(packets.map((r) => [r.patient, r.packet.patient])).values()] : db.patients;
  const list = pool.filter((x) => patientMatch(x, searchRecord));
  let p = pool.find((x) => x.id === selectedPatient);
  if (p && !list.some((x) => x.id === p.id)) p = null;
  const related = p
    ? rs
      ? packets.filter((r) => r.patient === p.id)
      : db.refs.filter((r) => r.patient === p.id)
    : [];
  const visits = p
    ? rs
      ? [...new Map(related.map((r) => [r.packet.visit.id, r.packet.visit])).values()]
      : db.visits.filter((v) => v.patient === p.id)
    : [];
  return (
    head(
      "Rekam medis elektronik",
      rs
        ? "Data di RSUD berasal dari paket rujukan yang telah diterima."
        : "Riwayat kunjungan dan hasil pemeriksaan di puskesmas.",
    ) +
    (db.role === "Dokter RSUD"
      ? ""
      : '<div class="tabs"><button data-action="records-local" class="tab ' +
        (!rs ? "active" : "") +
        '">Puskesmas Pulau Jampea</button><button data-action="records-rs" class="tab ' +
        (rs ? "active" : "") +
        '">RSUD Selayar</button></div>') +
    '<div class="grid split">' +
    panel(
      rs ? "Pasien rujukan diterima" : "Cari rekam medis",
      '<div class="searchbar">' +
        qfield("record-search", searchRecord, "Cari pasien, NIK, atau nomor RM") +
        '</div><div class="spacer"></div>' +
        (list.length
          ? table(
              ["Pasien", "Aksi"],
              list.map(
                (x) =>
                  '<tr class="' +
                  (x.id === selectedPatient ? "selected-row" : "") +
                  '"><td>' +
                  rowPerson(x) +
                  "</td><td>" +
                  btn("Buka", "pick-record", "file", "sm secondary", 'data-id="' + E(x.id) + '"') +
                  "</td></tr>",
              ),
            )
          : empty("Tidak ada rekam medis yang sesuai.")) +
        (rs
          ? '<div class="spacer"></div>' + info("Rujukan yang belum terkirim tidak ditampilkan di RSUD.")
          : ""),
    ) +
    panel(
      "Detail rekam medis",
      !p
        ? empty("Pilih pasien untuk melihat riwayat.")
        : patientDetail(p) +
            '<div class="hr"></div><h3>Riwayat kunjungan</h3>' +
            (visits.length
              ? visits.slice().reverse().map(recordVisit).join("")
              : empty("Belum ada kunjungan.")) +
            '<div class="hr"></div><h3>Riwayat rujukan</h3>' +
            (related.length
              ? related
                  .map(
                    (r) =>
                      '<div class="record-card"><div class="between"><b>' +
                      E(r.id) +
                      "</b>" +
                      statePill(r.status) +
                      '</div><small class="muted">' +
                      E(r.destination) +
                      " · " +
                      E(r.poli) +
                      "</small><p>" +
                      E(r.summary) +
                      "</p></div>",
                  )
                  .join("")
              : empty("Belum ada rujukan.")),
    ) +
    "</div>"
  );
}
function refForm(visitId = "") {
  const eligible = db.visits.filter(
    (v) => v.status === "Selesai" && v.exam && !db.refs.some((r) => r.visit === v.id),
  );
  let v = eligible.find((x) => x.id === visitId) || eligible[0];
  if (!v)
    return toast(
      "Tidak ada pemeriksaan selesai yang dapat dirujuk. Selesaikan pemeriksaan terlebih dahulu.",
      true,
    );
  const list = eligible
    .map(
      (x) =>
        '<option value="' +
        E(x.id) +
        '" ' +
        (x.id === v.id ? "selected" : "") +
        ">" +
        E(x.id + " · " + getPatient(x.patient)?.name) +
        "</option>",
    )
    .join("");
  modal(
    "Buat rujukan antarpulau",
    "Pemeriksaan yang telah diselesaikan dapat dikirim ke RSUD Selayar.",
    '<form data-form="ref"><div class="formgrid">' +
      fld(
        "Kunjungan pasien *",
        "ref-visit",
        '<select id="ref-visit" name="ref-visit">' + list + "</select>",
        true,
      ) +
      fld("Fasilitas penerima", "ref-dest", input("ref-dest", "RSUD Selayar", "text", "readonly")) +
      fld(
        "Poli penerima",
        "ref-poli",
        select(
          "ref-poli",
          ["Poli Penyakit Dalam", "Poli Anak", "Poli Umum", "Poli Bedah", "Poli Gigi"],
          "Poli Penyakit Dalam",
        ),
      ) +
      fld(
        "Alasan rujukan",
        "ref-reason",
        select(
          "ref-reason",
          ["Pemeriksaan lanjutan", "Perlu penanganan spesialis", "Fasilitas pemeriksaan tidak tersedia"],
          "Pemeriksaan lanjutan",
        ),
        true,
      ) +
      fld(
        "Ringkasan pemeriksaan *",
        "ref-summary",
        textarea("ref-summary", v.exam.diagnosis + " — " + v.exam.action, 'required maxlength="1000"'),
        true,
      ) +
      '</div><div id="ref-preview" class="spacer"></div>' +
      info("Data rujukan baru berstatus antrean. Pengiriman dilakukan dari menu Sinkronisasi.") +
      '<div class="form-footer">' +
      btn("Batal", "close-modal", "", "secondary") +
      '<button type="submit" class="btn">' +
      ic("check") +
      "Masukkan ke antrean</button></div></form>",
  );
}
function refDetail(r) {
  if (!r) return empty("Pilih rujukan dari daftar.");
  const p = getPatient(r.patient),
    v = getVisit(r.visit);
  return (
    '<div class="between"><div><h2 style="margin:0">' +
    E(r.id) +
    '</h2><span class="muted small">' +
    E(date(r.date)) +
    " · " +
    E(time(r.date)) +
    "</span></div>" +
    statePill(r.status) +
    '</div><div class="hr"></div>' +
    patientDetail(p) +
    '<div class="detail-grid">' +
    dataItem("Tujuan", r.destination) +
    dataItem("Poli penerima", r.poli) +
    dataItem("Alasan rujukan", r.reason) +
    dataItem("Nomor kunjungan", r.visit) +
    '</div><div class="spacer"></div><h3>Ringkasan medis</h3><div class="record-card"><p>' +
    E(r.summary) +
    '</p></div><h3>Lampiran</h3><div class="row">' +
    pill("Identitas pasien", "blue") +
    pill("Rekam pemeriksaan", "blue") +
    "</div>" +
    (v?.exam ? vitalHTML(v.exam) : "") +
    (r.status === "Terkirim"
      ? info("Diterima RSUD Selayar pada " + date(r.sent) + " " + time(r.sent))
      : info("Paket tersimpan lokal dan belum diterima RSUD.", "warn"))
  );
}
function referralsPage() {
  const rows = db.refs.filter(
    (r) =>
      (filterRef === "Semua" || r.status === filterRef) &&
      (!searchRef ||
        patientMatch(getPatient(r.patient), searchRef) ||
        r.id.toLowerCase().includes(searchRef.toLowerCase())),
  );
  return (
    head(
      "Rujukan antarpulau",
      "Buat dan pantau rujukan ke fasilitas penerima.",
      checkAccess("Dokter puskesmas") ? btn("Buat rujukan", "new-ref", "plus") : "",
    ) +
    '<div class="grid split">' +
    panel(
      "Daftar rujukan",
      '<div class="toolbar"><div class="searchbar">' +
        qfield("ref-search", searchRef, "Cari NIK, nomor RM, atau rujukan") +
        '</div><select id="ref-filter" class="compact" aria-label="Status rujukan">' +
        opts(["Semua", "Antrean", "Gagal", "Konflik", "Terkirim"], filterRef) +
        "</select></div>" +
        (rows.length
          ? table(
              ["Rujukan", "Pasien", "Status", "Aksi"],
              rows.map(
                (r) =>
                  '<tr class="' +
                  (r.id === selectedRef ? "selected-row" : "") +
                  '"><td><b>' +
                  E(r.id) +
                  '</b><br><small class="muted">' +
                  E(r.poli) +
                  "</small></td><td>" +
                  rowPerson(getPatient(r.patient)) +
                  "</td><td>" +
                  statePill(r.status) +
                  "</td><td>" +
                  btn("Detail", "pick-ref", "eye", "sm secondary", 'data-id="' + E(r.id) + '"') +
                  "</td></tr>",
              ),
            )
          : empty("Tidak ada rujukan yang sesuai.")),
    ) +
    panel("Detail rujukan", refDetail(getRef(selectedRef))) +
    "</div>"
  );
}
function syncPage() {
  const r = getRef(selectedRef);
  let pending = db.refs.filter((r) => r.status !== "Terkirim");
  return (
    head(
      "Sinkronisasi data",
      "Pantau antrean offline-first dan status pengiriman ke RSUD Selayar.",
      btn(
        db.online ? "Nonaktifkan koneksi" : "Aktifkan koneksi",
        "toggle-online",
        "wifi",
        db.online ? "secondary" : "",
      ) + btn("Kirim semua antrean", "sync-all", "sync", "secondary"),
    ) +
    '<div class="grid four">' +
    metric("Antrean", db.refs.filter((r) => r.status === "Antrean").length, "Siap dikirim", "queue") +
    metric(
      "Gagal / konflik",
      db.refs.filter((r) => ["Gagal", "Konflik"].includes(r.status)).length,
      "Perlu tindak lanjut",
      "alert",
    ) +
    metric("Terkirim", db.refs.filter((r) => r.status === "Terkirim").length, "Diterima RSUD", "check") +
    metric(
      "Mode koneksi",
      db.online ? "Aktif" : "Luring",
      db.online ? "Pengiriman diizinkan" : "Data tetap tersimpan",
      "wifi",
    ) +
    '</div><div class="spacer"></div>' +
    info(
      db.online
        ? "Koneksi simulasi sedang aktif. Pengiriman bersifat lokal, tidak tersambung server rumah sakit."
        : "Mode luring aktif. Pengiriman diblokir sampai koneksi simulasi diaktifkan.",
      db.online ? "" : "warn",
    ) +
    '<div class="spacer"></div><div class="grid split">' +
    panel(
      "Antrean dan riwayat pengiriman",
      db.refs.length
        ? table(
            ["Rujukan", "Pasien", "Percobaan", "Status", "Aksi"],
            db.refs.map(
              (r) =>
                '<tr class="' +
                (r.id === selectedRef ? "selected-row" : "") +
                '"><td><b>' +
                E(r.id) +
                "</b></td><td>" +
                rowPerson(getPatient(r.patient)) +
                "</td><td>" +
                r.attempts +
                "</td><td>" +
                statePill(r.status) +
                "</td><td>" +
                btn("Pilih", "pick-ref", "eye", "sm secondary", 'data-id="' + E(r.id) + '"') +
                "</td></tr>",
            ),
          )
        : empty("Belum ada rujukan."),
    ) +
    panel(
      "Detail pengiriman",
      !r
        ? empty("Pilih rujukan untuk mengelola pengiriman.")
        : '<div class="between"><b>' +
            E(r.id) +
            " · " +
            E(getPatient(r.patient)?.name) +
            "</b>" +
            statePill(r.status) +
            '</div><div class="timeline"><div class="timeline-step done"><span class="marker">' +
            ic("check") +
            '</span><span>Rujukan dibuat</span><span class="muted">' +
            E(time(r.date)) +
            '</span></div><div class="timeline-step ' +
            (r.attempts > 0 ? "done" : "") +
            '"><span class="marker">' +
            ic(r.attempts > 0 ? "check" : "clock") +
            '</span><span>Pengiriman paket</span><span class="muted">' +
            r.attempts +
            ' percobaan</span></div><div class="timeline-step ' +
            (r.status === "Terkirim" ? "done" : "") +
            '"><span class="marker">' +
            ic(r.status === "Terkirim" ? "check" : "clock") +
            '</span><span>Diterima RSUD</span><span class="muted">' +
            (r.sent ? E(time(r.sent)) : "Menunggu") +
            "</span></div></div>" +
            dataItem("Lampiran diterima", r.status === "Terkirim" ? "2 dari 2" : "0 dari 2") +
            '<div class="spacer"></div>' +
            (r.status === "Terkirim"
              ? info("Paket diterima. Pengiriman ulang tidak diperlukan.")
              : r.status === "Konflik"
                ? info(
                    "Versi data berbeda. Tinjau dan konfirmasi penyelesaian konflik sebelum mengirim ulang.",
                    "warn",
                  ) +
                  '<div class="spacer"></div>' +
                  btn("Selesaikan konflik", "resolve-conflict", "check", "", 'data-id="' + E(r.id) + '"')
                : btn(
                    r.status === "Gagal" ? "Coba kirim ulang" : "Kirim rujukan",
                    "send-ref",
                    "sync",
                    "",
                    'data-id="' + E(r.id) + '"',
                  )) +
            (r.status !== "Terkirim" && r.status !== "Konflik"
              ? '<div class="spacer"></div><div class="row">' +
                btn("Uji gagal kirim", "fail-ref", "alert", "secondary", 'data-id="' + E(r.id) + '"') +
                btn("Uji konflik", "conflict-ref", "alert", "secondary", 'data-id="' + E(r.id) + '"') +
                "</div>"
              : ""),
    ) +
    "</div>"
  );
}
function reportData() {
  let all = db.visits;
  if (reportPeriod === "Hari ini")
    all = all.filter(
      (v) =>
        new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Makassar",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(new Date(v.date)) === today(),
    );
  return all;
}
function reportsPage() {
  const visits = reportData(),
    complete = visits.filter((v) => v.status === "Selesai").length;
  let sent = db.refs.filter((r) => r.status === "Terkirim").length;
  return (
    head(
      "Pelaporan pelayanan",
      "Ringkasan kunjungan dan ekspor statistik agregat.",
      btn("Unduh CSV", "export-report", "download"),
    ) +
    '<div class="toolbar"><label for="report-period" style="margin:0">Periode</label><select id="report-period" class="compact">' +
    opts(["Semua", "Hari ini"], reportPeriod) +
    '</select></div><div class="grid four">' +
    metric("Kunjungan", visits.length, "Pada periode dipilih", "queue") +
    metric("Selesai", complete, "Kunjungan diperiksa", "check") +
    metric("Pasien unik", new Set(visits.map((v) => v.patient)).size, "Pasien pada periode", "users") +
    metric("Rujukan terkirim", sent, "Seluruh periode", "ref") +
    '</div><div class="spacer"></div><div class="grid two">' +
    panel("Distribusi poli", bars(visits)) +
    panel(
      "Metode pembayaran",
      PAY.map((p) => {
        const n = visits.filter((v) => v.pay === p).length;
        return (
          '<div class="bar-row"><span>' +
          E(p) +
          '</span><div class="bar-track"><div class="bar-fill" style="width:' +
          (visits.length ? (n / visits.length) * 100 : 0) +
          '%"></div></div><b>' +
          n +
          "</b></div>"
        );
      }).join("") +
        '<div class="hr"></div>' +
        info("CSV berisi jumlah agregat per poli dan cara pembayaran. Identitas pasien tidak diekspor."),
    ) +
    "</div>"
  );
}
function auditPage() {
  let roles = ["Semua", ...Object.keys(ROLES)];
  let arr = db.audit.filter(
    (a) =>
      (filterAudit === "Semua" || a.role === filterAudit) &&
      (!searchAudit ||
        [a.action, a.detail, a.role].some((x) => x.toLowerCase().includes(searchAudit.toLowerCase()))),
  );
  return (
    head(
      "Riwayat aktivitas",
      "Jejak aksi lokal untuk meninjau perubahan data.",
      btn("Ekspor aktivitas", "export-audit", "download"),
    ) +
    panel(
      "Log aktivitas",
      '<div class="toolbar"><div class="searchbar">' +
        qfield("audit-search", searchAudit, "Cari aktivitas, nomor RM, atau rujukan") +
        '</div><select class="compact" id="audit-filter" aria-label="Peran">' +
        opts(roles, filterAudit) +
        "</select></div>" +
        (arr.length
          ? table(
              ["Waktu", "Peran", "Aktivitas", "Detail"],
              arr.map(
                (a) =>
                  "<tr><td>" +
                  E(date(a.date)) +
                  '<br><small class="muted">' +
                  E(time(a.date)) +
                  "</small></td><td>" +
                  pill(a.role, "blue") +
                  "</td><td>" +
                  E(a.action) +
                  '</td><td class="wraptext">' +
                  E(a.detail) +
                  "</td></tr>",
              ),
            )
          : empty("Tidak ada aktivitas yang sesuai.")) +
        '<div class="spacer"></div>' +
        info("Log ini disimpan lokal sebagai demonstrasi, bukan audit keamanan yang tahan manipulasi."),
    )
  );
}
function fieldErr(message) {
  let e = $("#form-error");
  if (e) e.textContent = message;
  toast(message, true);
}
function validDate(d) {
  return /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d)) && d <= today();
}
function formValues(form) {
  return Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
}
function sendRef(r) {
  if (!r || r.status === "Terkirim" || r.status === "Konflik") return false;
  let patient = getPatient(r.patient),
    visit = getVisit(r.visit);
  if (!patient || !visit?.exam || visit.status !== "Selesai") {
    r.status = "Gagal";
    r.attempts++;
    log("Sinkronisasi gagal", r.id + " · lampiran tidak lengkap.");
    return false;
  }
  r.attempts++;
  r.status = "Terkirim";
  r.sent = ts();
  r.packet = { patient: clone(patient), visit: clone(visit) };
  log("Sinkronisasi rujukan", r.id + " · diterima " + r.destination + ".");
  return true;
}
function syncOne(id) {
  if (!checkAccess("Petugas sinkronisasi")) return toast("Peran ini tidak dapat mengirim rujukan.", true);
  let r = getRef(id);
  if (!db.online) return toast("Aktifkan koneksi sebelum mengirim data.", true);
  if (!r) return toast("Pilih rujukan terlebih dahulu.", true);
  if (r.status === "Terkirim") return toast("Rujukan ini sudah terkirim.", true);
  if (r.status === "Konflik") return toast("Selesaikan konflik terlebih dahulu.", true);
  let success = sendRef(r);
  persist();
  render();
  toast(success ? "Rujukan diterima oleh RSUD Selayar." : "Paket tidak lengkap; pengiriman gagal.", !success);
}
function syncAll() {
  if (!checkAccess("Petugas sinkronisasi")) return toast("Peran ini tidak dapat mengirim rujukan.", true);
  if (!db.online) return toast("Aktifkan koneksi sebelum mengirim data.", true);
  let pool = db.refs.filter((r) => ["Antrean", "Gagal"].includes(r.status));
  if (!pool.length) return toast("Tidak ada antrean siap kirim.");
  let sent = pool.filter(sendRef).length;
  persist();
  render();
  toast(sent + " dari " + pool.length + " rujukan diterima.");
}
function simulateFailure(id, type) {
  if (!checkAccess("Petugas sinkronisasi")) return toast("Peran ini tidak dapat mengirim rujukan.", true);
  if (!db.online) return toast("Aktifkan koneksi sebelum menguji pengiriman.", true);
  const r = getRef(id);
  if (!r || r.status === "Terkirim" || r.status === "Konflik")
    return toast("Status rujukan tidak mendukung uji ini.", true);
  r.attempts++;
  r.status = type;
  log(
    type === "Konflik" ? "Konflik sinkronisasi" : "Sinkronisasi gagal",
    r.id + " · kondisi uji " + type.toLowerCase() + ".",
  );
  persist();
  render();
  toast(
    type === "Konflik"
      ? "Konflik terdeteksi. Tinjau data sebelum pengiriman."
      : "Pengiriman gagal. Rujukan tetap tersimpan lokal.",
    true,
  );
}
function downloadCSV(name, rows) {
  const escape = (v) => {
    let s = String(v ?? "");
    if (/^[=+@\-\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const blob = new Blob(["\ufeff" + rows.map((row) => row.map(escape).join(",")).join("\r\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const u = URL.createObjectURL(blob);
  let a = document.createElement("a");
  a.href = u;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}
document.addEventListener("submit", (e) => {
  const form = e.target;
  if (!form.matches("form[data-form]")) return;
  e.preventDefault();
  const values = formValues(form),
    type = form.dataset.form,
    id = form.dataset.id;
  if (type === "patient") {
    if (!checkAccess("Petugas loket")) return fieldErr("Peran ini tidak dapat mengubah identitas.");
    const nik = values["p-nik"],
      name = values["p-name"],
      dob = values["p-dob"];
    if (!name || !/^0000\d{12}$/.test(nik) || !validDate(dob))
      return fieldErr("Nama, NIK dummy 16 digit (awalan 0000) dan tanggal lahir yang valid diperlukan.");
    if (db.patients.some((p) => p.nik === nik && p.id !== id))
      return fieldErr("NIK sudah terdaftar. Gunakan identitas dummy lainnya.");
    const update = {
      nik,
      name,
      dob,
      sex: values["p-sex"],
      address: values["p-address"],
      allergy: values["p-allergy"] || "Belum dicatat",
    };
    if (id) {
      let p = getPatient(id);
      if (!p) return fieldErr("Pasien tidak ditemukan.");
      Object.assign(p, update);
      selectedPatient = p.id;
      saveChange("Identitas pasien diperbarui", p.id + " · " + p.name, "Identitas pasien diperbarui.");
    } else {
      let p = { id: numid("RM-", ++db.seq.patient), ...update };
      db.patients.push(p);
      selectedPatient = p.id;
      page = "patients";
      saveChange("Pasien baru terdaftar", p.id + " · " + p.name, "Pasien berhasil didaftarkan.");
    }
  } else if (type === "visit") {
    if (!checkAccess("Petugas loket")) return fieldErr("Peran ini tidak dapat membuat kunjungan.");
    let p = getPatient(id);
    if (!p) return fieldErr("Pasien tidak ditemukan.");
    if (p.archived) return fieldErr("Pasien diarsipkan. Aktifkan kembali terlebih dahulu.");
    if (db.visits.some((v) => v.patient === p.id && v.status !== "Selesai" && v.poli === values["v-poli"]))
      return fieldErr("Pasien sudah mempunyai antrean aktif di poli tersebut.");
    let v = {
      id: numid("KJ-", ++db.seq.visit),
      patient: p.id,
      poli: values["v-poli"],
      pay: values["v-pay"],
      date: ts(),
      status: "Menunggu",
      exam: null,
    };
    db.visits.push(v);
    selectedPatient = p.id;
    selectedVisit = v.id;
    saveChange(
      "Kunjungan baru",
      v.id + " · " + p.id + " · " + v.poli,
      "Kunjungan tersimpan untuk " + p.name + ".",
    );
  } else if (type === "exam") {
    if (!checkAccess("Dokter puskesmas")) return fieldErr("Peran ini tidak dapat menyimpan pemeriksaan.");
    let v = getVisit(id);
    if (!v) return fieldErr("Kunjungan tidak ditemukan.");
    if (!values["ex-complaint"] || !values["ex-diagnosis"] || !values["ex-action"] || !values["ex-doctor"])
      return fieldErr("Lengkapi keluhan, hasil pemeriksaan, tindakan, dan pemeriksa.");
    const p = getPatient(v.patient);
    v.exam = {
      complaint: values["ex-complaint"],
      diagnosis: values["ex-diagnosis"],
      action: values["ex-action"],
      bp: values["ex-bp"],
      pulse: values["ex-pulse"],
      temp: values["ex-temp"],
      spo2: values["ex-spo2"],
      allergy: values["ex-allergy"] || "Belum dicatat",
      doctor: values["ex-doctor"],
      recorded: ts(),
    };
    v.status = "Selesai";
    p.allergy = v.exam.allergy;
    selectedVisit = v.id;
    selectedPatient = p.id;
    saveChange("Pemeriksaan disimpan", v.id + " · " + p.id, "Pemeriksaan tersimpan untuk " + p.name + ".");
  } else if (type === "ref") {
    if (!checkAccess("Dokter puskesmas")) return fieldErr("Peran ini tidak dapat membuat rujukan.");
    let v = getVisit(values["ref-visit"]);
    if (!v || !v.exam || v.status !== "Selesai")
      return fieldErr("Pilih kunjungan dengan pemeriksaan selesai.");
    if (db.refs.some((r) => r.visit === v.id)) return fieldErr("Kunjungan ini sudah memiliki rujukan.");
    if (!values["ref-summary"]) return fieldErr("Ringkasan pemeriksaan tidak boleh kosong.");
    let r = {
      id: numid("RJ-", ++db.seq.ref),
      patient: v.patient,
      visit: v.id,
      destination: "RSUD Selayar",
      poli: values["ref-poli"],
      reason: values["ref-reason"],
      summary: values["ref-summary"],
      date: ts(),
      status: "Antrean",
      attempts: 0,
      sent: null,
      packet: null,
    };
    db.refs.push(r);
    selectedRef = r.id;
    saveChange("Rujukan dibuat", r.id + " · " + r.patient, "Rujukan " + r.id + " tersimpan di antrean.");
  } else if (type === "delete-patient") {
    if (db.role !== "Admin") return fieldErr("Akses ditolak.");
    if (values["delete-confirm"] !== "HAPUS") return fieldErr("Ketik HAPUS untuk mengonfirmasi.");
    let p = getPatient(id);
    if (!p || !/^0000[0-9]{12}$/.test(p.nik)) return fieldErr("Pasien dummy tidak ditemukan.");
    let related = patientRelated(id);
    const visitIds = new Set(related.visits.map((v) => v.id)),
      refIds = new Set(related.refs.map((r) => r.id));
    db.patients = db.patients.filter((x) => x.id !== id);
    db.visits = db.visits.filter((v) => v.patient !== id);
    db.refs = db.refs.filter((r) => r.patient !== id);
    if (selectedPatient === id) selectedPatient = null;
    if (visitIds.has(selectedVisit)) selectedVisit = null;
    if (refIds.has(selectedRef)) selectedRef = null;
    saveChange(
      "Data pasien demo dihapus",
      p.id + " · " + related.visits.length + " kunjungan, " + related.refs.length + " rujukan dihapus.",
      "Data pasien fiktif berhasil dihapus.",
    );
  } else if (type === "reset-demo") {
    if (db.role !== "Admin") return fieldErr("Akses ditolak.");
    if (values["reset-confirm"] !== "RESET") return fieldErr("Ketik RESET untuk mengonfirmasi.");
    db = seed();
    selectedPatient = selectedVisit = selectedRef = null;
    searchPatients = searchQueue = searchRef = searchRecord = searchAudit = "";
    filterPatient = filterQueue = filterRef = filterAudit = reportPeriod = "Semua";
    recordFacility = "Puskesmas";
    page = "patients";
    saveChange(
      "Data demo dikembalikan",
      "Data tambahan lokal dihapus dan data awal dipulihkan.",
      "Data demo berhasil dikembalikan.",
    );
  } else if (type === "role") {
    let newRole = values["role-select"];
    if (!ROLES[newRole]) return;
    db.role = newRole;
    selectedPatient = selectedVisit = selectedRef = null;
    recordFacility = newRole === "Dokter RSUD" ? "RSUD" : "Puskesmas";
    page = "dashboard";
    saveChange("Peran demo diubah", newRole, "Peran aktif: " + newRole + ".");
  }
});
document.addEventListener("click", (e) => {
  let n = e.target.closest("[data-nav]");
  if (n) {
    go(n.dataset.nav);
    return;
  }
  const t = e.target.closest("[data-action]");
  if (!t || t.disabled) return;
  let a = t.dataset.action,
    id = t.dataset.id;
  switch (a) {
    case "close-modal":
      closeModal();
      break;
    case "change-role":
      modal(
        "Pilih peran pengguna",
        "Akses menu dibatasi untuk demonstrasi alur kerja. Ini bukan login atau autentikasi keamanan.",
        '<form data-form="role"><label for="role-select">Peran</label><select id="role-select" name="role-select">' +
          opts(Object.keys(ROLES), db.role) +
          '</select><div class="spacer"></div>' +
          info(
            "Peran admin dapat membuka seluruh modul. Dokter RSUD hanya melihat paket rujukan yang sudah diterima.",
          ) +
          '<div class="form-footer">' +
          btn("Batal", "close-modal", "", "secondary") +
          '<button class="btn" type="submit">Pilih peran</button></div></form>',
      );
      break;
    case "toggle-online":
      db.online = !db.online;
      log("Status koneksi diubah", db.online ? "Terhubung" : "Luring");
      persist();
      render();
      toast(db.online ? "Koneksi simulasi aktif." : "Mode luring aktif.");
      break;
    case "new-patient":
      if (checkAccess("Petugas loket")) patientForm();
      else toast("Akses ditolak.", true);
      break;
    case "edit-patient":
      if (checkAccess("Petugas loket")) patientForm(id);
      else toast("Akses ditolak.", true);
      break;
    case "pick-patient":
      selectedPatient = id;
      render();
      break;
    case "archive-patient":
      archivePatient(id);
      break;
    case "confirm-archive": {
      if (!checkAccess("Petugas loket")) return toast("Akses ditolak.", true);
      let p = getPatient(id);
      if (!p) return toast("Pasien tidak ditemukan.", true);
      if (!p.archived && patientRelated(id).visits.some((v) => v.status !== "Selesai"))
        return toast("Masih ada antrean aktif.", true);
      p.archived = !p.archived;
      p.archivedAt = p.archived ? ts() : null;
      saveChange(
        p.archived ? "Pasien diarsipkan" : "Pasien diaktifkan kembali",
        p.id,
        p.archived ? "Pasien diarsipkan; riwayat tetap tersimpan." : "Pasien kembali aktif.",
      );
      break;
    }
    case "delete-patient":
      deletePatient(id);
      break;
    case "reset-demo":
      resetDemo();
      break;
    case "book-visit":
      if (checkAccess("Petugas loket")) visitForm(id);
      else toast("Akses ditolak.", true);
      break;
    case "go-patients":
      go("patients");
      break;
    case "go-queue":
      go("queue");
      break;
    case "go-sync":
      go("sync");
      break;
    case "open-exam": {
      if (!checkAccess("Dokter puskesmas")) return toast("Akses ditolak.", true);
      let v = getVisit(id);
      if (!v) return;
      selectedVisit = id;
      selectedPatient = v.patient;
      if (v.status === "Menunggu") {
        v.status = "Diperiksa";
        log("Pemeriksaan dimulai", v.id + " · " + v.patient);
        persist();
      }
      go("exam");
      break;
    }
    case "records-local":
      recordFacility = "Puskesmas";
      selectedPatient = null;
      searchRecord = "";
      render();
      break;
    case "records-rs":
      recordFacility = "RSUD";
      selectedPatient = null;
      searchRecord = "";
      render();
      break;
    case "open-rs":
      recordFacility = "RSUD";
      selectedPatient = null;
      go("records");
      break;
    case "pick-record":
      selectedPatient = id;
      render();
      break;
    case "new-ref":
      if (checkAccess("Dokter puskesmas")) refForm();
      else toast("Akses ditolak.", true);
      break;
    case "pick-ref":
      selectedRef = id;
      render();
      break;
    case "send-ref":
      syncOne(id);
      break;
    case "sync-all":
      syncAll();
      break;
    case "fail-ref":
      simulateFailure(id, "Gagal");
      break;
    case "conflict-ref":
      simulateFailure(id, "Konflik");
      break;
    case "resolve-conflict": {
      if (!checkAccess("Petugas sinkronisasi")) return toast("Akses ditolak.", true);
      const r = getRef(id);
      if (!r || r.status !== "Konflik") return;
      modal(
        "Penyelesaian konflik",
        r.id + " · " + getPatient(r.patient)?.name,
        info(
          "Untuk skenario demo ini, gunakan versi data pemeriksaan lokal yang terbaru. Paket kembali ke antrean dan dapat dikirim ulang.",
          "warn",
        ) +
          '<div class="form-footer">' +
          btn("Batal", "close-modal", "", "secondary") +
          btn("Gunakan versi lokal", "confirm-resolve", "check", "", 'data-id="' + E(id) + '"') +
          "</div>",
      );
      break;
    }
    case "confirm-resolve": {
      let r = getRef(id);
      if (!r || r.status !== "Konflik" || !checkAccess("Petugas sinkronisasi")) return;
      r.status = "Antrean";
      saveChange(
        "Konflik diselesaikan",
        r.id + " · versi lokal dipilih.",
        "Konflik diselesaikan. Silakan kirim ulang.",
      );
      break;
    }
    case "export-report": {
      let visits = reportData();
      downloadCSV("laporan_rme_selayar.csv", [
        ["Periode", reportPeriod],
        ["Poli", "Total", "Selesai", "Menunggu", "Diperiksa"],
        ...POLIS.map((p) => {
          let vs = visits.filter((v) => v.poli === p);
          return [
            p,
            vs.length,
            vs.filter((v) => v.status === "Selesai").length,
            vs.filter((v) => v.status === "Menunggu").length,
            vs.filter((v) => v.status === "Diperiksa").length,
          ];
        }),
        [],
        ["Pembayaran", "Total"],
        ...PAY.map((p) => [p, visits.filter((v) => v.pay === p).length]),
      ]);
      log("Laporan CSV diekspor", reportPeriod);
      persist();
      toast("Laporan siap diunduh.");
      break;
    }
    case "export-audit": {
      let arr = db.audit.filter(
        (a) =>
          (filterAudit === "Semua" || a.role === filterAudit) &&
          (!searchAudit ||
            [a.action, a.detail, a.role].some((x) => x.toLowerCase().includes(searchAudit.toLowerCase()))),
      );
      downloadCSV("audit_rme_selayar.csv", [
        ["Waktu", "Peran", "Aktivitas", "Detail"],
        ...arr.map((a) => [a.date, a.role, a.action, a.detail]),
      ]);
      toast("Log aktivitas siap diunduh.");
      break;
    }
  }
});
document.addEventListener("input", (e) => {
  let id = e.target.id,
    v = e.target.value;
  switch (id) {
    case "patient-search":
      searchPatients = v;
      break;
    case "queue-search":
      searchQueue = v;
      break;
    case "ref-search":
      searchRef = v;
      break;
    case "record-search":
      searchRecord = v;
      break;
    case "audit-search":
      searchAudit = v;
      break;
    default:
      return;
  }
  render();
  setSearch(id, v);
});
document.addEventListener("change", (e) => {
  let id = e.target.id,
    v = e.target.value;
  switch (id) {
    case "patient-filter":
      filterPatient = v;
      break;
    case "queue-filter":
      filterQueue = v;
      break;
    case "ref-filter":
      filterRef = v;
      break;
    case "audit-filter":
      filterAudit = v;
      break;
    case "report-period":
      reportPeriod = v;
      break;
    case "exam-select": {
      let visit = getVisit(v);
      selectedVisit = v || null;
      selectedPatient = visit?.patient || null;
      if (visit?.status === "Menunggu" && checkAccess("Dokter puskesmas")) {
        visit.status = "Diperiksa";
        log("Pemeriksaan dimulai", visit.id);
        persist();
      }
      break;
    }
    case "ref-visit": {
      let v1 = getVisit(v);
      if (v1?.exam) $("#ref-summary").value = v1.exam.diagnosis + " — " + v1.exam.action;
      return;
    }
    default:
      return;
  }
  render();
});
$("#modal").addEventListener("click", (e) => {
  if (e.target === $("#modal")) closeModal();
});
render();
