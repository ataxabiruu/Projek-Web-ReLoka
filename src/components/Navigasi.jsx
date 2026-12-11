"use client";
// Bagian Sindi Seftiani
import Link from "next/link";
import { Search, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const menu = [
  { href: "/", nama: "Beranda" },
  { href: "/katalog", nama: "Katalog" },
  { href: "/tentang", nama: "Tentang Kami" },
];

export default function Navigasi() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-[92%] max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 md:h-[72px] md:flex-nowrap md:py-0">
        {/* Logo */}
        <Link
          href="/"
          className="order-1 text-2xl font-extrabold text-primary md:order-none"
        >
          Re<span className="text-foreground">Loka.</span>
        </Link>

        {/* Menu: satu baris penuh di HP, di tengah di desktop */}
        <div className="order-3 grid w-full grid-cols-3 text-center text-xs font-semibold text-muted-foreground min-[360px]:text-sm md:order-none md:flex md:w-auto md:items-center md:gap-8">
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="py-2 transition hover:text-primary md:py-0"
            >
              {m.nama}
            </Link>
          ))}
        </div>

        <div className="contents lg:flex lg:items-center lg:gap-3">
          {/* Pencarian: baris sendiri di HP, di samping tombol di desktop besar */}
          <div className="relative order-4 w-full md:hidden lg:order-none lg:block lg:w-56">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Cari barang..." className="w-full pl-9" />
          </div>

          <Link
            href="/jual"
            className={`${buttonVariants({ size: "lg" })} order-2 md:order-none`}
          >
            <Plus className="size-4" />
            Jual Barang
          </Link>
        </div>
      </nav>
    </header>
  );
}