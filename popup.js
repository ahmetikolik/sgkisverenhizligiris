let allData = []; // Global veri burada tutulur

document.getElementById("excelFile").addEventListener("change", function(e) {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function(e) {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: "array" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });
    allData = json;
    showData(json);
  };

  reader.readAsArrayBuffer(file);
});

// Arama inputunu dinle
document.getElementById("searchInput").addEventListener("input", function () {
  const query = this.value.toLowerCase();
  const filtered = allData.filter((row) => {
    return row.length >= 5 && row.join(" ").toLowerCase().includes(query);
  });
  showData(filtered);
});

function showData(data) {
  const container = document.getElementById("tableContainer");
  container.innerHTML = "";

  data.forEach((row, index) => {
    if (row.length >= 5) {
      const div = document.createElement("div");
      div.classList.add("entry");

      // Firma Adı
      const firma = document.createElement("div");
      firma.classList.add("firma");
      firma.textContent = `Firma: ${row[0]}`;
      div.appendChild(firma);

      // Gönder butonu
      const btn = document.createElement("button");
      btn.textContent = "Gönder";
      btn.classList.add("gonder-btn");
      btn.addEventListener("click", () => {
        chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
          chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: fillSGKFormFromExcel,
            args: [row[1], row[2], row[3], row[4]], // B, C, D, E sütunları
          });
        });
      });
      div.appendChild(btn);

      // TC, şifre bilgileri
      const info = document.createElement("div");
      info.classList.add("bilgi");
      info.innerHTML = `
        <strong>TC:</strong> ${row[1]} | 
        <strong>İşyeri Kod:</strong> ${row[2]} | 
        <strong>Sistem Şifre:</strong> ${row[3]} | 
        <strong>İşyeri Şifre:</strong> ${row[4]}
      `;
      div.appendChild(info);

      container.appendChild(div);
    }
  });
}

function fillSGKFormFromExcel(tc, isyeriKod, sistemSifre, isyeriSifre) {
  document.getElementById("kullaniciIlkKontrollerGiris_username").value = tc;
  document.getElementById("kullaniciIlkKontrollerGiris_isyeri_kod").value = isyeriKod;
  document.getElementById("kullaniciIlkKontrollerGiris_password").value = sistemSifre;
  document.getElementById("kullaniciIlkKontrollerGiris_isyeri_sifre").value = isyeriSifre;
}
