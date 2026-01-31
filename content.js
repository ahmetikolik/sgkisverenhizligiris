const data = JSON.parse(localStorage.getItem("excelData"));
if (data && data.length >= 4) {
  document.getElementById("kullaniciIlkKontrollerGiris_username").value = data[0];
  document.getElementById("kullaniciIlkKontrollerGiris_isyeri_kod").value = data[1];
  document.getElementById("kullaniciIlkKontrollerGiris_password").value = data[2];
  document.getElementById("kullaniciIlkKontrollerGiris_isyeri_sifre").value = data[3];
}
