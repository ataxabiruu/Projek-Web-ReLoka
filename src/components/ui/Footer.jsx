// Bagian Ando - Komponen Footer ReLoka
import Link from "next/link";
import { MessageCircle, ShieldAlert, Heart } from "lucide-react";
import { WA_ADMIN_TAMPIL, tautanWaAdminHapusProduk } from "@/lib/kontak";

export default function Footer() {
  const linkHapusBarang = tautanWaAdminHapusProduk({
    idProduk: "",
    namaProduk: "",
    namaPenjual: "",
  });

  return (
    <footer className="mt-20 border-t bg-white">
      <div className="mx-auto grid w-[92%] max-w-6xl gap-10 py-12 md:grid-cols-4">
        {/* Kolom 1: Profil Singkat ReLoka */}
        <div className="space-y-3 md:col-span-1">
          <p className="text-2xl font-extrabold text-primary">
            Re<span className="text-foreground">Loka.</span>
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Platform jual beli pakaian dan fashion preloved yang sederhana, transparan, dan mudah diakses untuk mendukung gaya hidup berkelanjutan.
          </p>
        </div>

        {/* Kolom 2: Navigasi Utama */}
        <div className="space-y-3 text-sm">
          <p className="font-semibold text-foreground">Navigasi</p>
          <div className="flex flex-col gap-2 text-muted-foreground">
            <Link href="/beranda" className="hover:text-primary transition-colors">Beranda</Link>
            <Link href="/katalog" className="hover:text-primary transition-colors">Semua Katalog</Link>
            <Link href="/tentang" className="hover:text-primary transition-colors">Tentang ReLoka</Link>
            <Link href="/jual" className="hover:text-primary transition-colors">Mulai Jual Barang</Link>
          </div>
        </div>

        {/* Kolom 3: Kategori Fashion Populer */}
        <div className="space-y-3 text-sm">
          <p className="font-semibold text-foreground">Kategori Fashion</p>
          <div className="flex flex-col gap-2 text-muted-foreground">
            <Link href="/katalog?kategori=Atasan" className="hover:text-primary transition-colors">Atasan & Kaos</Link>
            <Link href="/katalog?kategori=Bawahan" className="hover:text-primary transition-colors">Celana & Rok</Link>
            <Link href="/katalog?kategori=Outerwear" className="hover:text-primary transition-colors">Jaket & Hoodie</Link>
            <Link href="/katalog?kategori=Sepatu" className="hover:text-primary transition-colors">Sepatu & Sandal</Link>
            <Link href="/katalog?kategori=Aksesori" className="hover:text-primary transition-colors">Tas & Aksesori</Link>
          </div>
        </div>

        {/* Kolom 4: Bantuan & Kontak Admin */}
        <div className="space-y-3 text-sm">
          <p className="font-semibold text-foreground">Bantuan & Layanan</p>
          <div className="flex flex-col gap-2.5 text-muted-foreground">
            <a
              href={linkHapusBarang}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
            >
              <MessageCircle className="size-4 shrink-0" />
              Lapor Barang Terjual
            </a>
            <p className="text-xs leading-relaxed">
              Barangmu sudah laku? Chat admin di WhatsApp: <strong className="text-foreground">{WA_ADMIN_TAMPIL}</strong> untuk menghapusnya dari katalog.
            </p>
          </div>
        </div>
      </div>

      {/* Baris Disclaimer Keamanan Transaksi Mandiri */}
      <div className="border-t bg-secondary/30 py-4 text-xs text-muted-foreground">
        <div className="mx-auto flex w-[92%] max-w-6xl flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-2">
            <ShieldAlert className="size-4 shrink-0 text-primary" />
            <span>
              <strong>Pemberitahuan Transaksi:</strong> Seluruh kesepakatan harga, pembayaran, dan pengiriman dilakukan langsung via WhatsApp antara penjual dan calon pembeli.
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <span>© 2026 ReLoka. Dibuat dengan</span>
            <Heart className="size-3 fill-primary text-primary" />
            <span>oleh Sindi, Destya, dan Ando.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
