// Bagian Sindi Seftiani
import Link from "next/link";
import { Search, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Navigasi() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-[72px] w-[92%] max-w-6xl items-center justify-between gap-6">
        <Link href="/" className="text-2xl font-extrabold text-primary">
          Re<span className="text-foreground">Loka.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-semibold text-muted-foreground md:flex">
          <Link href="/" className="transition hover:text-primary">Beranda</Link>
          <Link href="/katalog" className="transition hover:text-primary">Katalog</Link>
          <Link href="/tentang" className="transition hover:text-primary">Tentang Kami</Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Cari barang..." className="w-56 pl-9" />
          </div>

          <Link href="/jual" className={buttonVariants({ size: "lg" })}>
            <Plus className="size-4" />
            Jual Barang
          </Link>
        </div>
      </nav>
    </header>
  );
}