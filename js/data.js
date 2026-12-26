/* =========================================================================
   DATASET: Energi Terbarukan Indonesia
   Sumber data (dikompilasi):
   - IRENA, Renewable Energy Statistics / Statistical Profile Indonesia 2023
     https://www.irena.org/IRENADocuments/Statistical_Profiles/Asia/Indonesia_Asia_RE_SP.pdf
   - Kementerian ESDM & Ember (via S&P Global / Databoks)

   Catatan: angka dibulatkan dalam satuan MW (Megawatt). Beberapa nilai
   tahun antara merupakan estimasi karena perbedaan definisi antar sumber.
   ========================================================================= */

/* 1) Kapasitas terpasang EBT per jenis, tahun 2023 (MW) — untuk BAR CHART */
const kapasitasPerJenis = {
  labels: ["Air (Hidro)", "Bioenergi", "Panas Bumi", "Surya", "Angin"],
  nilai:  [6570,          3375,        2598,          637,     152],
  satuan: "MW"
};

/* 2) Tren total kapasitas EBT nasional 2018–2023 (MW) — untuk LINE CHART */
const trenKapasitas = {
  labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
  nilai:  [9400,   10200,  10500,  10900,  12603,  13332],
  satuan: "MW"
};

/* 3) Komposisi kapasitas pembangkit nasional 2023 — untuk PIE CHART
      Total ± 93 GW: fosil ± 80 GW (86%), EBT ± 13 GW (14%) */
const komposisiPembangkit = {
  labels: ["Energi Fosil", "Energi Terbarukan (EBT)"],
  nilai:  [80000,          13332],
  satuan: "MW"
};

/* Angka ringkasan untuk kartu statistik di bagian atas dashboard */
const ringkasan = {
  totalEBT: 13332,          // MW, 2023
  jenisTerbesar: "Air (Hidro)",
  pangsaEBT: 14,            // % dari total kapasitas nasional
  pertumbuhan: 42           // % kenaikan EBT 2018 → 2023
};
