/* Render nama + ekspor PDF (desain tidak berubah, hanya nama) */
const Certificate = {
  el: null,

  init() {
    this.el = document.getElementById("certificate");
    this.fitPreview();
    window.addEventListener("resize", () => this.fitPreview());
  },

  setName(name) {
    document.getElementById("cert-name").textContent = name.trim() || "A. Faisal Ismail, S.Pd.I";
  },

  /* Skala pratinjau agar muat di layar, tanpa mengubah ukuran asli */
  fitPreview() {
    const stage = document.getElementById("cert-stage");
    const vp = document.getElementById("cert-viewport");
    const scale = Math.min(1, (vp.clientWidth - 28) / 1122);
    stage.style.transform = `scale(${scale})`;
    stage.style.height = `${794 * scale}px`;
    stage.style.width = `${1122 * scale}px`;
  },

  async downloadPDF() {
    const stage = document.getElementById("cert-stage");
    const prevTransform = stage.style.transform;
    const prevW = stage.style.width, prevH = stage.style.height;

    // lepas skala supaya html2canvas merekam ukuran asli 1122×794
    stage.style.transform = "none";
    stage.style.width = "1122px"; stage.style.height = "794px";

    await document.fonts.ready;

    const name = document.getElementById("cert-name").textContent.trim();
    const safe = name.replace(/[\\/:*?"<>|]+/g, "_").replace(/\s+/g, " ");

    const opt = {
      margin: 0,
      filename: `Sertifikat - ${safe}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 3, useCORS: true, backgroundColor: "#ffffff", logging: false },
      jsPDF: { unit: "mm", format: "a4", orientation: "landscape" }
    };

    try {
      await html2pdf().set(opt).from(this.el).save();
      return true;
    } finally {
      stage.style.transform = prevTransform;
      stage.style.width = prevW; stage.style.height = prevH;
    }
  }
};
