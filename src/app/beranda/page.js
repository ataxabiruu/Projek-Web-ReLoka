// Bagian Sindi Seftiani (Halaman beranda lama yang dipindahkan ke /beranda)
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Search,
  MessageCircle,
  Handshake,
  Wallet,
  ShieldCheck,
  Leaf,
  ArrowRight,
} from "lucide-react";
import Navigasi from "@/components/Navigasi";
import Banner from "@/components/ui/Banner";
// import Kategori from "@/components/Kategori";
//import KartuProduk from "@/components/KartuProduk";
import Footer from "@/components/ui/Footer";
// import { ambilProduk } from "@/lib/api";
// import { ambilSession } from "@/lib/session";

export const dynamic = "force-dynamic";

const langkah = [
  {
    ikon: Search,
    judul: "Pilih Barang",
    isi: "Telusuri katalog fashion preloved dan periksa deskripsi kondisi barang dengan cermat.",
  },
  {
    ikon: MessageCircle,
    judul: "Hubungi Penjual",
    isi: "Klik tombol WhatsApp untuk bertanya detail minus fisik, nego harga, atau minta video barang terkini.",
  },
  {
    ikon: Handshake,
    judul: "Sepakati Transaksi",
    isi: "Tentukan metode pembayaran dan pengiriman secara langsung dan aman.",
  },
];

const keunggulan = [
  {
    ikon: Wallet,
    judul: "Tanpa Potongan Admin",
    isi: "100% keuntungan untuk penjual. ReLoka tidak mengambil komisi dari penjualanmu.",
  },
  {
    ikon: ShieldCheck,
    judul: "Transparansi Kondisi",
    isi: "Keterangan kondisi jujur dan anti tipu-tipu. Minus barang wajib dicantumkan penjual.",
  },
  {
    ikon: Leaf,
    judul: "Gaya Hidup Berkelanjutan",
    isi: "Mendukung fesyen ramah lingkungan dan hemat dengan memberi pakaian kesempatan kedua.",
  },
];

export default async function Beranda() {
  // const session = await ambilSession();
  // if (!session) {
  //   redirect("/masuk?peran=pembeli");
  // }

  // const produk = await ambilProduk();

  return (
    <>
      <Navigasi />
      <main>
        <Banner />
        {/* <Kategori /> */}

        <section className="mx-auto w-[92%] max-w-6xl py-10">
          <h2 className="mb-6 text-2xl font-extrabold">Produk pilihan</h2>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {/* {produk.slice(0, 4).map((item) => (
              <KartuProduk key={item.id} item={item} />
            ))} */}
          </div>
        </section>

        <section className="mx-auto w-[92%] max-w-6xl py-10">
          <h2 className="mb-6 text-2xl font-extrabold">Baru diunggah</h2>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {/* {produk.slice(4, 8).map((item) => (
              <KartuProduk key={item.id} item={item} />
            ))} */}
          </div>
        </section>

        <section
          className="mx-auto w-[92%] max-w-6xl py-10"
          aria-labelledby="judul-cara-kerja"
        >
          <h2
            id="judul-cara-kerja"
            className="mb-2 text-2xl font-extrabold"
          >
            Cara Belanja &amp; Jual di ReLoka
          </h2>
          <p className="mb-6 text-sm text-muted-foreground">
            3 langkah mudah, tanpa ribet dan tanpa perantara.
          </p>
          <ol className="grid gap-5 sm:grid-cols-3">
            {langkah.map(({ ikon: Ikon, judul, isi }, indeks) => (
              <li
                key={judul}
                className="space-y-3 rounded-2xl border bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                    <Ikon className="size-5" />
                  </span>
                  <span className="text-3xl font-extrabold text-primary/30">
                    {indeks + 1}
                  </span>
                </div>
                <h3 className="font-bold">
                  {indeks + 1}. {judul}
                </h3>
                <p className="text-sm text-muted-foreground">{isi}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="mx-auto w-[92%] max-w-6xl py-10"
          aria-labelledby="judul-keunggulan"
        >
          <h2
            id="judul-keunggulan"
            className="mb-6 text-2xl font-extrabold"
          >
            Kenapa Memilih ReLoka?
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {keunggulan.map(({ ikon: Ikon, judul, isi }) => (
              <div
                key={judul}
                className="space-y-3 rounded-2xl border bg-white p-6"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <Ikon className="size-5" />
                </span>
                <h3 className="font-bold">{judul}</h3>
                <p className="text-sm text-muted-foreground">{isi}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="mx-auto w-[92%] max-w-6xl py-10"
          aria-labelledby="judul-cta-jual"
        >
          <div className="flex flex-col gap-6 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-3">
              <h2
                id="judul-cta-jual"
                className="text-3xl font-extrabold sm:text-4xl"
              >
                Mulai Jual Pakaianmu
              </h2>
              <p className="text-primary-foreground/90">
                Punya pakaian yang menumpuk tapi masih layak pakai? Jadikan
                penghasilan tambahan sekarang.
              </p>
            </div>
            <Link
              href="/jual"
              className="inline-flex flex-none items-center justify-center gap-2 rounded-2xl bg-background px-8 py-4 text-base font-bold text-primary shadow-lg transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Mulai Jual Sekarang
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

