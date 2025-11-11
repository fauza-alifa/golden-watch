// Menyimpan seluruh data reports ke Local Storage
function saveReports() {
  localStorage.setItem("reports", JSON.stringify(reports));
}

function addReport() {
  // Variable untuk menyimpan data report
  const report = {
    id: Date.now().toString(),
    title: document.getElementById("judul").value,
    category: document.getElementById("kategori").value,
    description: document.getElementById("deskripsi").value,
    location: document.getElementById("lokasi").value,
    kecamatan: document.getElementById("kecamatan").value,
    kelurahan: document.getElementById("kelurahan").value,
    name: document.getElementById("nama").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("telepon").value,
    status: "pending",
    createdAt: new Date().toISOString(),
    coordinates: null,
  };

  // Minta izin lokasi ke device
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      // Berhasil dpt lokasi
      (pos) => {
        report.coordinates = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        report.location = `${pos.coords.latitude.toFixed(
          5
        )}, ${pos.coords.longitude.toFixed(5)}`;

        // Menyimpan ke Array dan Local Storage
        reports.unshift(report);
        saveReports();
        closeModal();
        applyFilters();
        updateStatus();
        initMap();
        alert("Laporan berhasil ditambahkan");
      },
      // Gagal dpt lokasi
      (err) => {
        console.warn("Gagal ambil lokasi", err.message);
      }
    );
  } else {
    alert("Browser kamu tidak mendukung geolocation");
  }
}

// Menghapus Data Report Berdasarkan ID
function deleteReport(id) {
  const yakin = confirm("Yakin mau menghapus laporan ini?");
  if (yakin) {
    reports = reports.filter((report) => report.id !== id);
    saveReports();
    applyFilters();
    updateStatus();
  }
}
