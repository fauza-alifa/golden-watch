let currentFilter = "all";
let currentSearch = "";

// Render Data
function renderReports(list = reports) {
  const container = document.getElementById("reportList");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `
      <div class="no-reports">
        <p>Tidak ada laporan yang ditemukan</p>
      </div>
    `;
    return;
  }

  list.forEach((report) => {
    const card = document.createElement("div");
    card.className = "report-card";
    card.innerHTML = `
        <div class="report-header">
            <h3 class="report-title">${report.title}</h3>
            <span class="report-status status-${report.status}">${
      STATUS_TEXT[report.status]
    }</span>
        </div>

        <span class="report-category">${CATEGORY_TEXT[report.category]}</span>
        <p class="report-desc">${report.description}</p>

        <div class="report-meta">
            <div class="report-location">
                <span>${report.location}</span>
            </div>
            <span>${new Date(report.createdAt).toLocaleDateString(
              "id-ID"
            )}</span>
        </div>

        <div class="report-actions">
            <button class="btn-action btn-edit" onclick="editReport('${
              report.id
            }')">Edit</button>
            <button class="btn-action btn-detail" onclick="showDetail('${
              report.id
            }')"><div class="text">Detail</div></button>
            <button class="btn-action btn-delete" onclick="deleteReport('${
              report.id
            }')">Delete</button>
        </div>
        `;

    container.appendChild(card);
  });
}

// Update status counters
function updateStatus() {
  document.getElementById("stat-total").textContent = reports.length;
  document.getElementById("stat-pending").textContent = reports.filter(
    (report) => report.status === "pending"
  ).length;
  document.getElementById("stat-progress").textContent = reports.filter(
    (report) => report.status === "progress"
  ).length;
  document.getElementById("stat-resolved").textContent = reports.filter(
    (report) => report.status === "resolved"
  ).length;
}

// Filter buttons functionality
function setupFilterButtons() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      // Get filter type from button text
      const filterText = this.textContent.toLowerCase();
      let status = "all";

      if (filterText === "menunggu") status = "pending";
      else if (filterText === "diproses") status = "progress";
      else if (filterText === "selesai") status = "resolved";

      currentFilter = status;
      applyFilters();
    });
  });
}

// Search functionality
function setupSearch() {
  const searchInput = document.querySelector(
    ".filter-section .search-box input"
  );

  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      currentSearch = e.target.value.trim();
      applyFilters();
    });
  }
}

// Apply both filters and search
function applyFilters() {
  const filteredReports = filterReports(currentFilter, currentSearch);
  renderReports(filteredReports);
}

// Edit report function
function editReport(id) {
  const report = reports.find((r) => r.id === id);
  if (report) {
    // Mengisi form dengan data yang telah ada
    document.getElementById("judul").value = report.title;
    document.getElementById("kategori").value = report.category;
    document.getElementById("deskripsi").value = report.description;
    document.getElementById("lokasi").value = report.location;
    document.getElementById("kecamatan").value = report.kecamatan;
    document.getElementById("kelurahan").value = report.kelurahan;
    document.getElementById("nama").value = report.name;
    document.getElementById("email").value = report.email;
    document.getElementById("telepon").value = report.phone;

    // Mengubah form ke mode edit
    const form = document.getElementById("addForm");
    form.dataset.editId = id;
    form.querySelector(".btn-submit").textContent = "Update Laporan";

    openModal();
  }
}

// Show detail function
// Show detail function dengan modal
function showDetail(id) {
  const report = reports.find((r) => r.id === id);
  if (report) {
    openDetailModal(report);
  }
}

// Open detail modal
function openDetailModal(report) {
  const modal = document.getElementById("modalDetail");
  const content = document.getElementById("detailContent");

  content.innerHTML = `
    <div class="detail-section">
      <div class="detail-row">
        <div class="detail-label">Judul</div>
        <div class="detail-value">${report.title}</div>
      </div>
      <div class="detail-row">
        <div class="detail-label">Kategori</div>
        <div class="detail-value">${CATEGORY_TEXT[report.category]}</div>
      </div>
      <div class="detail-row">
        <div class="detail-label">Status</div>
        <div class="detail-value status-${report.status}">${
    STATUS_TEXT[report.status]
  }</div>
      </div>
    </div>
    
    <div class="detail-section">
      <div class="detail-label">Deskripsi</div>
      <div class="detail-description">${report.description}</div>
    </div>
    
    <div class="detail-section">
      <div class="detail-row">
        <div class="detail-label">Lokasi</div>
        <div class="detail-value">${report.location}</div>
      </div>
      <div class="detail-row">
        <div class="detail-label">Kecamatan</div>
        <div class="detail-value">${report.kecamatan}</div>
      </div>
      <div class="detail-row">
        <div class="detail-label">Kelurahan</div>
        <div class="detail-value">${report.kelurahan}</div>
      </div>
      ${
        report.coordinates
          ? `
        <div class="detail-map">
          <div>📍 Peta Lokasi: ${report.coordinates.lat.toFixed(
            5
          )}, ${report.coordinates.lng.toFixed(5)}</div>
        </div>
      `
          : ""
      }
    </div>
    
    <div class="detail-section">
      <div class="detail-row">
        <div class="detail-label">Pelapor</div>
        <div class="detail-value">${report.name}</div>
      </div>
      <div class="detail-row">
        <div class="detail-label">Email</div>
        <div class="detail-value">${report.email}</div>
      </div>
      <div class="detail-row">
        <div class="detail-label">Telepon</div>
        <div class="detail-value">${report.phone}</div>
      </div>
      <div class="detail-row">
        <div class="detail-label">Tanggal</div>
        <div class="detail-value">${new Date(
          report.createdAt
        ).toLocaleDateString("id-ID", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}</div>
      </div>
    </div>
    
    <div class="detail-actions" style="margin-top: 1.5rem; display: flex; gap: 0.5rem;">
      <button class="btn-action btn-edit" onclick="editReport('${
        report.id
      }'); closeDetailModal();" style="flex: 1;">Edit Laporan</button>
      <button class="btn-action btn-delete" onclick="deleteReport('${
        report.id
      }'); closeDetailModal();" style="flex: 1;">Hapus Laporan</button>
    </div>
  `;

  modal.style.display = "flex";
}

// Close detail modal
function closeDetailModal() {
  const modal = document.getElementById("modalDetail");
  modal.style.display = "none";
}

// Modal functions
const modal = document.getElementById("modalTambah");
const form = document.getElementById("addForm");

function openModal() {
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
  // Reset form
  form.reset();
  form.dataset.editId = "";
  form.querySelector(".btn-submit").textContent = "Kirim Laporan";
}

// Form submission (handle both add and edit)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const editId = form.dataset.editId;
  if (editId) {
    updateReport(editId);
  } else {
    addReport();
  }
});

// Update existing report
function updateReport(id) {
  const reportIndex = reports.findIndex((r) => r.id === id);
  if (reportIndex !== -1) {
    reports[reportIndex] = {
      ...reports[reportIndex],
      title: document.getElementById("judul").value,
      category: document.getElementById("kategori").value,
      description: document.getElementById("deskripsi").value,
      location: document.getElementById("lokasi").value,
      kecamatan: document.getElementById("kecamatan").value,
      kelurahan: document.getElementById("kelurahan").value,
      name: document.getElementById("nama").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("telepon").value,
    };

    saveReports();
    closeModal();
    applyFilters();
    alert("Laporan berhasil diupdate");
  }
}

// Smooth scroll
function setupNavbarNavigation() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  renderReports();
  updateStatus();
  setupFilterButtons();
  setupSearch();
  setupNavbarNavigation();
});
