// Kategori
const CATEGORY_TEXT = {
  jalan: "Jalan & Infrastruktur",
  kebersihan: "Kebersihan",
  lampu: "Lampu Jalan",
  drainase: "Drainase",
  fasilitas: "Fasilitas Umum",
  lainnya: "Lainnya",
};

const STATUS_TEXT = {
  pending: "Menunggu",
  progress: "Diproses",
  resolved: "Selesai",
};

let reports = JSON.parse(localStorage.getItem("reports")) || [];

// Fungsi filter reports
function filterReports(status = "all", searchTerm = "") {
  let filtered = reports;

  // Filter by status
  if (status !== "all") {
    filtered = filtered.filter((report) => report.status === status);
  }

  // Filter by search term
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter((report) => {
      return (
        report.title.toLowerCase().includes(term) ||
        report.description.toLowerCase().includes(term) ||
        report.location.toLowerCase().includes(term) ||
        report.kecamatan.toLowerCase().includes(term) ||
        report.kelurahan.toLowerCase().includes(term) ||
        report.name.toLowerCase().includes(term) ||
        CATEGORY_TEXT[report.category].toLowerCase().includes(term)
      );
    });
  }

  return filtered;
}

// Data sample untuk testing
if (reports.length === 0) {
  reports = [];
  saveReports();
}
