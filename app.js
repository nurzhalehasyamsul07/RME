const patients = [];
const form = document.querySelector("#patient-form");
const tableBody = document.querySelector("#patient-table-body");
const searchInput = document.querySelector("#patient-search");
const emptyState = document.querySelector("#empty-state");
const toast = document.querySelector("#toast");
const sidebar = document.querySelector("#sidebar");
const sidebarBackdrop = document.querySelector("#sidebar-backdrop");
let toastTimer;

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function formatToday(date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3200);
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarBackdrop.classList.remove("visible");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
}

function renderPatients(query = "") {
  const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");
  const visiblePatients = patients.filter((patient) =>
    `${patient.name} ${patient.medicalRecord}`.toLocaleLowerCase("id-ID").includes(normalizedQuery),
  );
  tableBody.replaceChildren();

  visiblePatients.forEach((patient) => {
    const row = document.createElement("tr");
    const recordCell = document.createElement("td");
    recordCell.className = "medical-record";
    recordCell.textContent = patient.medicalRecord;

    const nameCell = document.createElement("td");
    const nameWrap = document.createElement("span");
    nameWrap.className = "patient-name-cell";
    const avatar = document.createElement("span");
    avatar.className = "patient-mini-avatar";
    avatar.textContent = patient.name.trim().charAt(0).toLocaleUpperCase("id-ID");
    const name = document.createElement("span");
    name.textContent = patient.name;
    nameWrap.append(avatar, name);
    nameCell.append(nameWrap);

    const genderCell = document.createElement("td");
    genderCell.textContent = patient.gender;
    const clinicCell = document.createElement("td");
    clinicCell.textContent = patient.clinic;
    const dateCell = document.createElement("td");
    dateCell.textContent = dateFormatter.format(patient.registeredAt);
    const statusCell = document.createElement("td");
    const status = document.createElement("span");
    status.className = "status-badge";
    status.textContent = "Terdaftar";
    statusCell.append(status);

    row.append(recordCell, nameCell, genderCell, clinicCell, dateCell, statusCell);
    tableBody.append(row);
  });

  emptyState.hidden = visiblePatients.length > 0;
  if (visiblePatients.length === 0 && normalizedQuery) {
    emptyState.querySelector("strong").textContent = "Pasien tidak ditemukan";
    emptyState.querySelector("p").textContent = "Coba gunakan nama atau nomor rekam medis yang lain.";
  } else {
    emptyState.querySelector("strong").textContent = "Belum ada data pasien";
    emptyState.querySelector("p").textContent = "Data pasien akan tampil di sini setelah pendaftaran.";
  }
  document.querySelector("#total-patients").textContent = String(patients.length).padStart(2, "0");
  document.querySelector("#today-registrations").textContent = String(
    patients.filter((patient) => patient.registeredAt.toDateString() === new Date().toDateString()).length,
  ).padStart(2, "0");
  document.querySelector("#nav-count").textContent = patients.length;
  document.querySelector("#patient-count-label").textContent =
    `Menampilkan ${visiblePatients.length} dari ${patients.length} pasien`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const patient = {
    medicalRecord: `RM-${String(patients.length + 1).padStart(4, "0")}`,
    name: String(data.get("name")).trim(),
    nik: String(data.get("nik")).trim(),
    birthDate: String(data.get("birthDate")),
    gender: String(data.get("gender")),
    phone: String(data.get("phone")).trim(),
    address: String(data.get("address")).trim(),
    clinic: String(data.get("clinic")),
    insurance: String(data.get("insurance")),
    registeredAt: new Date(),
  };
  patients.unshift(patient);
  renderPatients(searchInput.value);
  form.reset();
  showToast(`Pasien berhasil didaftarkan dengan nomor RM ${patient.medicalRecord}.`);
});

searchInput.addEventListener("input", () => renderPatients(searchInput.value));
document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const isOpen = sidebar.classList.toggle("open");
  sidebarBackdrop.classList.toggle("visible", isOpen);
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
sidebarBackdrop.addEventListener("click", closeSidebar);
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    closeSidebar();
  });
});

document.querySelector("#today-date").textContent = formatToday();
document.querySelector("#footer-year").textContent = new Date().getFullYear();
renderPatients();
