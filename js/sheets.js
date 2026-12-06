/* Baca & tulis Google Spreadsheet */
const Sheets = {

  /* ---------- BACA ----------
     Prioritas: Apps Script (data real-time).
     Fallback : endpoint gviz JSON (sheet harus "Anyone with link: Viewer"). */
  async list() {
    if (CONFIG.APPS_SCRIPT_URL) {
      const res = await fetch(`${CONFIG.APPS_SCRIPT_URL}?action=list`);
      const data = await res.json();
      return (data.rows || []).slice(1); // buang header
    }
    // gviz mengembalikan JSONP: /*O_o*/ google.visualization.Query.setResponse({...});
    const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:json&gid=${CONFIG.SHEET_GID}`;
    const res = await fetch(url);
    const text = await res.text();
    const json = JSON.parse(text.slice(text.indexOf("(") + 1, text.lastIndexOf(")")));
    return json.table.rows.map(r => r.c.map(c => (c ? c.v : ""))).slice(1);
  },

  /* ---------- TULIS ----------
     Wajib lewat Apps Script (browser tidak bisa menulis langsung ke Sheet). */
  async add({ name, creator }) {
    if (!CONFIG.APPS_SCRIPT_URL) {
      throw new Error("APPS_SCRIPT_URL belum diisi di js/config.js — tulis tidak bisa dilakukan.");
    }
    const res = await fetch(CONFIG.APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // hindari preflight CORS
      body: JSON.stringify({
        action: "add",
        name,
        creator,
        title: "Peserta Workshop Hari Guru Nasional",
        clientTime: new Date().toISOString()
      })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Gagal menyimpan ke spreadsheet.");
    return data;
  }
};
