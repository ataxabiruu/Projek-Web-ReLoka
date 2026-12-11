"use client";
// Bagian Sindi Seftiani
import { useState } from "react";
import Link from "next/link";
import { Search, Plus, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const menu = [
  { href: "/", nama: "Beranda" },
  { href: "/katalog", nama: "Katalog" },
  { href: "/tentang", nama: "Tentang Kami" },
];

export default function Navigasi() {
  const [buka, setBuka] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-14 w-[92%] max-w-6xl items-center justify-between gap-4 md:h-[72px]">
        <Link href="/" className="text-2xl font-extrabold text-primary">
          Re<span className="text-foreground">Loka.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-semibold text-muted-foreground md:flex">
          {menu.map((m) => (
            <Link key={m.href} href={m.href} className="transition hover:text-primary">
              {m.nama}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Cari barang..." className="w-56 pl-9" />
          </div>

          <Link href="/jual" className={buttonVariants({ size: "lg" })}>
            <Plus className="size-4" />
            <span className="hidden min-[380px]:inline">Jual Barang</span>
          </Link>

          <button
            onClick={() => setBuka(!buka)}
            className="md:hidden"
            aria-label="Buka menu"
          >
            {buka ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {buka && (
        <div className="border-t bg-white md:hidden">
          <div className="mx-auto flex w-[92%] max-w-6xl flex-col py-2">
            <div className="relative my-2">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Cari barang..." className="w-full pl-9" />
            </div>

            {menu.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                onClick={() => setBuka(false)}
                className="py-3 text-sm font-semibold text-muted-foreground hover:text-primary"
              >
                {m.nama}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}