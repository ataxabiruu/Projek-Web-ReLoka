// 👤 PENGERJA: Sindi & Ando (Quick Search Bar & Kata Kunci Populer)
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, MessageCircle, Search } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Chip pencarian populer (Ando): label tampil, kata kunci untuk filter katalog
const pencarianPopuler = [
  { label: "Jaket Vintage", cari: "Jaket" },
  { label: "Kemeja Flanel", cari: "Kemeja" },
  { label: "Celana Kulot", cari: "Kulot" },
  { label: "Dress Cantik", cari: "Dress" },
  { label: "Sepatu Sneaker", cari: "Sepatu" },
];

export default function Banner() {
  const router = useRouter();
  const [kataKunci, setKataKunci] = useState("");

  function handleCari(e) {
    e.preventDefault();
    if (!kataKunci.trim()) return;
    router.push(`/katalog?cari=${encodeURIComponent(kataKunci.trim())}`);
  }

  return (
    <section className="mx-auto grid w-[92%] max-w-6xl items-center gap-12 py-16 md:grid-cols-2 md:py-24">
      {/* Kolom Teks & Aksi */}
      <div className="space-y-6">
        <Badge variant="secondary" className="px-3 py-1 text-xs font-semibold">
          ♻️ Fashion preloved, pilihan berkelanjutan
        </Badge>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Temukan fashion <span className="text-primary">preloved</span> favoritmu
          dengan harga terjangkau.
        </h1>

        <p className="max-w-lg text-base text-muted-foreground">
          ReLoka mempermudah kamu menjual dan menemukan barang berkualitas yang
          masih layak pakai. Hubungi penjual langsung lewat WhatsApp.
        </p>

        {/* Tombol Aksi Utama */}
        <div className="flex flex-wrap gap-3">
          <Link href="/katalog" className={buttonVariants({ size: "lg" })}>
            Jelajahi Katalog
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/jual" className={buttonVariants({ size: "lg", variant: "outline" })}>
            Mulai Jual
          </Link>
        </div>

        {/* Quick Search Bar (Fitur Pencarian Cepat Langsung di Banner) */}
        <form onSubmit={handleCari} className="relative max-w-md pt-2">
          <div className="relative flex items-center">
            <Search className="absolute left-4 size-5 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              placeholder="Cari jaket, kemeja, celana, dress..."
              className="h-12 w-full rounded-full border border-input bg-white pl-12 pr-28 text-sm text-foreground shadow-xs outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="submit"
              className="absolute right-1.5 h-9 rounded-full bg-primary px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary/90"
            >
              Cari
            </button>
          </div>
        </form>

        {/* Chip Pencarian Populer */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-xs font-medium text-muted-foreground sm:w-auto">
            Populer dicari:
          </span>
          {pencarianPopuler.map(({ label, cari }) => (
            <Link
              key={label}
              href={`/katalog?cari=${encodeURIComponent(cari)}`}
              className="rounded-full border border-border bg-white px-3 py-1 text-xs text-muted-foreground shadow-xs transition-colors hover:border-primary hover:text-primary"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Nilai Tambah Singkat */}
        <div className="flex flex-wrap gap-6 pt-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-primary" /> Kondisi jelas & jujur
          </span>
          <span className="flex items-center gap-2">
            <MessageCircle className="size-4 text-primary" /> Chat via WhatsApp
          </span>
        </div>
      </div>

      {/* Kolom Visual Hero */}
      <div className="relative">
        <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-secondary shadow-md">
          <Image
            src="/hero.svg"
            alt="Koleksi fashion preloved ReLoka"
            fill
            priority
            unoptimized
            className="object-cover"
          />
        </div>

        {/* Floating Price Tag */}
        <div className="absolute -bottom-4 -left-4 rounded-2xl border bg-white px-5 py-3 shadow-lg">
          <p className="text-xs text-muted-foreground">Mulai dari</p>
          <p className="text-lg font-bold text-primary">Rp 25.000</p>
        </div>
      </div>
    </section>
  );
}
