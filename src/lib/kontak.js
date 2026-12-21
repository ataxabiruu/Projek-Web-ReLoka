// Bagian Ando - Helper Kontak & WhatsApp ReLoka

export const WA_ADMIN = "6283113100642";
export const WA_ADMIN_TAMPIL = "0831-1310-0642";

/**
 * Membersihkan dan menstandarisasi nomor WhatsApp ke format internasional (62xxx).
 * Mencegah error tautan wa.me akibat spasi, strip, tanda +, atau awalan 08.
 * Contoh input: '0812-3456-7890' -> output: '6281234567890'
 */
export function formatNomorWa(nomor) {
  if (!nomor) return "";

  // Hapus semua karakter yang bukan angka
  let bersih = String(nomor).replace(/\D/g, "");

  // Jika diawali '0', ganti dengan kode negara '62'
  if (bersih.startsWith("0")) {
    bersih = "62" + bersih.slice(1);
  }
  // Jika diawali '+62', karakter '+' sudah terhapus oleh regex sehingga menjadi '62'

  return bersih;
}

/**
 * Membuat tautan wa.me lengkap dengan pesan template saat pembeli ingin menghubungi penjual.
 */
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

/**
 * Membuat tautan wa.me ke Admin ReLoka untuk konfirmasi penghapusan barang yang sudah laku/terjual.
 */
export function tautanWaAdminHapusProduk({ idProduk, namaProduk, namaPenjual }) {
  const nomorAdmin = formatNomorWa(WA_ADMIN);
  const pesan = `Halo Admin ReLoka,\n\nSaya ingin konfirmasi bahwa barang saya sudah TERJUAL / ingin dihapus dari katalog:\n- ID Produk: ${idProduk || "-"}\n- Nama Barang: ${namaProduk || "-"}\n- Nama Penjual: ${namaPenjual || "-"}\n\nMohon bantuannya untuk dinonaktifkan dari katalog. Terima kasih!`;

  return `https://wa.me/${nomorAdmin}?text=${encodeURIComponent(pesan)}`;
}
