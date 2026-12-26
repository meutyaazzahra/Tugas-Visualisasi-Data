/* =========================================================================
   main.js — Render kartu statistik dan 3 chart (bar, line, pie) Chart.js
   ========================================================================= */

// Palet warna yang konsisten & mudah dibaca
const WARNA = {
  hijau:   "#16a34a",
  hijauTua:"#15803d",
  biru:    "#0ea5e9",
  kuning:  "#f59e0b",
  ungu:    "#8b5cf6",
  abu:     "#94a3b8",
  teks:    "#1e293b",
  grid:    "rgba(148, 163, 184, 0.2)"
};

// Format angka ribuan ala Indonesia (13332 -> "13.332")
const formatAngka = (n) => n.toLocaleString("id-ID");

/* ---------- Default global Chart.js ---------- */
Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
Chart.defaults.color = WARNA.teks;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;

/* ===================== KARTU STATISTIK ===================== */
function isiRingkasan() {
  document.getElementById("stat-total").textContent  = formatAngka(ringkasan.totalEBT);
  document.getElementById("stat-jenis").textContent  = ringkasan.jenisTerbesar;
  document.getElementById("stat-pangsa").textContent = ringkasan.pangsaEBT + "%";
  document.getElementById("stat-tumbuh").textContent = "+" + ringkasan.pertumbuhan + "%";
}

/* ===================== 1. BAR CHART ===================== */
function buatBarChart() {
  new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: kapasitasPerJenis.labels,
      datasets: [{
        label: "Kapasitas (MW)",
        data: kapasitasPerJenis.nilai,
        backgroundColor: [WARNA.hijau, WARNA.biru, WARNA.kuning, WARNA.ungu, WARNA.abu],
        borderRadius: 8,
        maxBarThickness: 70
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${formatAngka(ctx.parsed.y)} MW`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: "Kapasitas (MW)" },
          grid: { color: WARNA.grid },
          ticks: { callback: (v) => formatAngka(v) }
        },
        x: { grid: { display: false } }
      }
    }
  });
}

/* ===================== 2. LINE CHART ===================== */
function buatLineChart() {
  const canvas = document.getElementById("lineChart");
  const ctx = canvas.getContext("2d");

  // Gradien area di bawah garis
  const gradien = ctx.createLinearGradient(0, 0, 0, 320);
  gradien.addColorStop(0, "rgba(14, 165, 233, 0.35)");
  gradien.addColorStop(1, "rgba(14, 165, 233, 0.00)");

  new Chart(canvas, {
    type: "line",
    data: {
      labels: trenKapasitas.labels,
      datasets: [{
        label: "Total Kapasitas EBT (MW)",
        data: trenKapasitas.nilai,
        borderColor: WARNA.biru,
        backgroundColor: gradien,
        borderWidth: 3,
        pointBackgroundColor: WARNA.biru,
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.35,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true, position: "top" },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${formatAngka(ctx.parsed.y)} MW`
          }
        }
      },
      scales: {
        y: {
          title: { display: true, text: "Kapasitas (MW)" },
          grid: { color: WARNA.grid },
          ticks: { callback: (v) => formatAngka(v) }
        },
        x: {
          title: { display: true, text: "Tahun" },
          grid: { display: false }
        }
      }
    }
  });
}

/* ===================== 3. PIE CHART ===================== */
function buatPieChart() {
  const total = komposisiPembangkit.nilai.reduce((a, b) => a + b, 0);

  new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels: komposisiPembangkit.labels,
      datasets: [{
        data: komposisiPembangkit.nilai,
        backgroundColor: [WARNA.abu, WARNA.hijau],
        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom" },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const persen = ((ctx.parsed / total) * 100).toFixed(1);
              return ` ${formatAngka(ctx.parsed)} MW (${persen}%)`;
            }
          }
        }
      }
    }
  });
}

/* ===================== INISIALISASI ===================== */
document.addEventListener("DOMContentLoaded", () => {
  isiRingkasan();
  buatBarChart();
  buatLineChart();
  buatPieChart();
});
