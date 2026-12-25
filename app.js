(function () {
  const d = SUKAN_DATA;
  const $ = (id) => document.getElementById(id);

  // --- Tajuk dan maklumat hero ---
  $("nama-kejohanan").textContent = d.kejohanan.nama;
  $("tajuk-hero").textContent = d.kejohanan.nama;
  $("info-hero").textContent = d.kejohanan.tempat;

  // --- Senarai pengumuman ---
  $("pengumuman").innerHTML = d.pengumuman.map((p) => `<li>${escapeHtml(p)}</li>`).join("");

  // --- Tab navigasi ---
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      $(btn.dataset.tab).classList.add("active");
      history.replaceState(null, "", "#" + btn.dataset.tab);
    });
  });
  const hash = location.hash.slice(1);
  if (hash) {
    const btn = document.querySelector(`.tab[data-tab="${hash}"]`);
    if (btn) btn.click();
  }

  // --- Jadual acara (dengan carian) ---
  function paparJadual(filter = "") {
    const q = filter.toLowerCase();
    const rows = d.acara
      .filter((a) => `${a.nama} ${a.kategori} ${a.hari}`.toLowerCase().includes(q))
      .map((a) => {
        const kelas = a.status === "Selesai" ? "selesai" : a.status === "Berlangsung" ? "berlangsung" : "";
        return `<tr>
          <td>${escapeHtml(a.hari)}</td>
          <td>${escapeHtml(a.masa)}</td>
          <td>${escapeHtml(a.nama)}</td>
          <td>${escapeHtml(a.kategori)}</td>
          <td><span class="badge ${kelas}">${escapeHtml(a.status)}</span></td>
        </tr>`;
      });
    $("jadual-body").innerHTML = rows.join("") || `<tr><td colspan="5">Tiada padanan.</td></tr>`;
  }
  $("cari-acara").addEventListener("input", (e) => paparJadual(e.target.value));
  paparJadual();

  // Acara hari ini (contoh: acara berstatus "Berlangsung" atau "Akan Datang")
  $("acara-hari-ini").innerHTML = d.acara
    .filter((a) => a.status !== "Selesai")
    .slice(0, 3)
    .map((a) => `<li>${escapeHtml(a.masa)} – ${escapeHtml(a.nama)} (${escapeHtml(a.kategori)})</li>`)
    .join("") || "<li>Tiada acara lagi.</li>";

  // --- Keputusan (dengan carian) ---
  function paparKeputusan(filter = "") {
    const q = filter.toLowerCase();
    const rows = d.keputusan
      .filter((k) => `${k.nama} ${k.sekolah} ${k.acara}`.toLowerCase().includes(q))
      .map((k) => `<tr>
        <td>${escapeHtml(k.acara)}</td>
        <td>${k.tempat}</td>
        <td>${escapeHtml(k.nama)}</td>
        <td>${escapeHtml(k.sekolah)}</td>
        <td>${escapeHtml(k.masa)}</td>
      </tr>`);
    $("keputusan-body").innerHTML = rows.join("") || `<tr><td colspan="5">Tiada padanan.</td></tr>`;
  }
  $("cari-keputusan").addEventListener("input", (e) => paparKeputusan(e.target.value));
  paparKeputusan();

  // --- Kutipan pingat (disusun ikut emas, kemudian perak, kemudian gangsa) ---
  const pasukanTersusun = [...d.pasukan].sort(
    (a, b) => b.emas - a.emas || b.perak - a.perak || b.gangsa - a.gangsa
  );
  $("pasukan-body").innerHTML = pasukanTersusun
    .map((p, i) => `<tr>
      <td>${i + 1}</td>
      <td>${escapeHtml(p.nama)}</td>
      <td>${p.emas}</td>
      <td>${p.perak}</td>
      <td>${p.gangsa}</td>
      <td><strong>${p.emas + p.perak + p.gangsa}</strong></td>
    </tr>`)
    .join("");

  // --- Rekod kejohanan ---
  $("rekod-body").innerHTML = d.rekod
    .map((r) => `<tr>
      <td>${escapeHtml(r.acara)}</td>
      <td>${escapeHtml(r.pemegang)}</td>
      <td>${escapeHtml(r.rekod)}</td>
      <td>${r.tahun}</td>
    </tr>`)
    .join("");

  // --- Kiraan detik (countdown) ---
  const sasaran = new Date(d.kejohanan.mula).getTime();
  function kemaskiniKiraan() {
    const baki = sasaran - Date.now();
    const el = $("countdown");
    if (baki <= 0) {
      el.innerHTML = "<div><strong>Kejohanan sedang berlangsung / telah bermula</strong></div>";
      return;
    }
    const hari = Math.floor(baki / 86400000);
    const jam = Math.floor((baki % 86400000) / 3600000);
    const minit = Math.floor((baki % 3600000) / 60000);
    const saat = Math.floor((baki % 60000) / 1000);
    el.innerHTML = [
      ["Hari", hari], ["Jam", jam], ["Minit", minit], ["Saat", saat],
    ].map(([label, nilai]) => `<div><strong>${nilai}</strong>${label}</div>`).join("");
  }
  kemaskiniKiraan();
  setInterval(kemaskiniKiraan, 1000);

  // --- Pembantu: elak XSS daripada data ---
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }
})();
