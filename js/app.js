/* Wiring UI: form, tombol, daftar */
document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const status = (msg, ok = true) => {
    $("status").textContent = msg;
    $("status").className = "status " + (ok ? "ok" : "err");
  };

  Certificate.init();

  $("input-nama").addEventListener("input", e => Certificate.setName(e.target.value));
  $("btn-terapkan").addEventListener("click", () => {
    Certificate.setName($("input-nama").value);
    status("Nama diterapkan ke pratinjau.");
  });

  $("btn-pdf").addEventListener("click", async () => {
    const name = $("input-nama").value.trim();
    if (!name) return status("Isi nama terlebih dahulu.", false);

    $("btn-pdf").disabled = true;
    status("Membuat PDF…");
    try {
      await Certificate.downloadPDF();

      if ($("chk-simpan").checked) {
        status("PDF terunduh. Menyimpan ke spreadsheet…");
        try {
          await Sheets.add({ name, creator: $("input-pembuat").value.trim() || "-" });
          status("✅ PDF terunduh & tercatat di daftar spreadsheet.", true);
          loadDaftar();
        } catch (err) {
          status(`⚠ PDF terunduh, tapi gagal simpan: ${err.message}`, false);
        }
      } else {
        status("✅ PDF berhasil diunduh.", true);
      }
    } catch (err) {
      status("Gagal membuat PDF: " + err.message, false);
    } finally {
      $("btn-pdf").disabled = false;
    }
  });

  $("btn-refresh").addEventListener("click", loadDaftar);

  async function loadDaftar() {
    const tbody = $("tbody-daftar");
    tbody.innerHTML = `<tr><td colspan="4" class="empty">Memuat data…</td></tr>`;
    try {
      const rows = await Sheets.list();
      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="4" class="empty">Belum ada data. Unduh PDF untuk menambah entri.</td></tr>`;
        return;
      }
      tbody.innerHTML = rows.map((r, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${esc(fmtTime(r[0]))}</td>
          <td>${esc(r[1] || "")}</td>
          <td>${esc(r[2] || "")}</td>
        </tr>`).join("");
    } catch (err) {
      tbody.innerHTML = `<tr><td colspan="4" class="empty">Gagal memuat: ${esc(err.message)}
        <br><small>Pastikan sheet dibuka "Anyone with link: Viewer" atau Apps Script sudah diisi di config.js.</small></td></tr>`;
    }
  }

  function fmtTime(v) {
    if (typeof v === "number") { // gviz: serial date
      return new Date(Math.round((v - 25569) * 86400 * 1000)).toLocaleString("id-ID");
    }
    const d = new Date(v);
    return isNaN(d) ? (v || "") : d.toLocaleString("id-ID");
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  loadDaftar();
});
