function kirimWA() {
  let nama = document.getElementById("nama").value;
  let layanan = document.getElementById("layanan").value;

  let nomor = "083164470598"; // Ganti dengan nomor WhatsApp Anda

  let pesan =
    "Halo, saya ingin memesan jasa.%0A%0A" +
    "Nama: " +
    nama +
    "%0A" +
    "Layanan: " +
    layanan;

  window.open("https://wa.me/" + nomor + "?text=" + pesan, "_blank");
}
