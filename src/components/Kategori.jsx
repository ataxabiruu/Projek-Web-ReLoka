import Link from "next/link";
import { Shirt, Tag, Layers, Sparkles, Footprints, ShoppingBag, Watch } from "lucide-react";

const daftarKategori = [
  { nama: "Atasan", ikon: Shirt },
  { nama: "Bawahan", ikon: Tag },
  { nama: "Outerwear", ikon: Layers },
  { nama: "Dress", ikon: Sparkles },
  { nama: "Sepatu", ikon: Footprints },
  { nama: "Tas", ikon: ShoppingBag },
  { nama: "Aksesori", ikon: Watch },
];

export default function Kategori() {
  return (
    <section className="mx-auto w-[92%] max-w-6xl py-10">
      <h2 className="mb-6 text-2xl font-extrabold">Belanja per kategori</h2>

      <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {daftarKategori.map(({ nama, ikon: Ikon }) => (
          <Link
            key={nama}
            href={`/katalog?kategori=${nama}`}
            className="flex flex-col items-center gap-3 rounded-2xl border bg-white p-5 transition hover:border-primary hover:shadow-sm"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
              <Ikon className="size-6" />
            </span>
            <span className="text-sm font-semibold">{nama}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}