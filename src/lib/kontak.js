// Bagian Ando - Helper Kontak & WhatsApp ReLoka

export const WA_ADMIN = "6283113100642";
export const WA_ADMIN_TAMPIL = "0831-1310-0642";


export function formatNomorWa(nomor) {
  if (!nomor) return "";


  let bersih = String(nomor).replace(/\D/g, "");


  if (bersih.startsWith("0")) {
    bersih = "62" + bersih.slice(1);
  }
 

  return bersih;
}


export function tautanWaPenjual({ nomorWa, namaPenjual, namaProduk, hargaProduk }) {
  const nomorValid = formatNomorWa(nomorWa);
  if (!nomorValid) return "#";

  const nama = namaPenjual || "Penjual";
  const hargaTeks = typeof hargaProduk === "number" 
    ? `Rp ${hargaProduk.toLocaleString("id-ID")}` 
    : hargaProduk || "";

  const pesan = `Halo kak ${nama}, saya melihat barang "${namaProduk}" (${hargaTeks}) di ReLoka. Apakah barang ini masih tersedia?`;

  return `https://wa.me/${nomorValid}?text=${encodeURIComponent(pesan)}`;
}


export function tautanWaAdminHapusProduk({ idProduk, namaProduk, namaPenjual }) {
  const nomorAdmin = formatNomorWa(WA_ADMIN);
  const pesan = `Halo Admin ReLoka,\n\nSaya ingin konfirmasi bahwa barang saya sudah TERJUAL / ingin dihapus dari katalog:\n- ID Produk: ${idProduk || "-"}\n- Nama Barang: ${namaProduk || "-"}\n- Nama Penjual: ${namaPenjual || "-"}\n\nMohon bantuannya untuk dinonaktifkan dari katalog. Terima kasih!`;

  return `https://wa.me/${nomorAdmin}?text=${encodeURIComponent(pesan)}`;
}
