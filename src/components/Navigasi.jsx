"use client";
// Bagian Sindi Seftiani
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Plus, Home, Store, Info } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const menu = [
  { href: "/", nama: "Beranda", icon: Home },
  { href: "/katalog", nama: "Katalog", icon: Store },
  { href: "/jual", nama: "Jual", icon: Plus },
  { href: "/tentang", nama: "Tentang", icon: Info },
];

export default function Navigasi() {
  const pathname = usePathname();

  const aktif = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Header atas */}
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
        <nav className="mx-auto flex h-14 w-[92%] max-w-6xl items-center justify-between gap-4 md:h-[72px]">
          <Link href="/" className="text-2xl font-extrabold text-primary">
            Re<span className="text-foreground">Loka.</span>
          </Link>

          {/* Menu desktop */}
          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            {menu
              .filter((m) => m.href !== "/jual")
              .map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className={cn(
                    "transition hover:text-primary",
                    aktif(m.href) ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {m.nama === "Tentang" ? "Tentang Kami" : m.nama}
                </Link>
              ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Cari barang..." className="w-56 pl-9" />
            </div>

            {/* Tombol Jual hanya di desktop, di HP sudah ada di tab bar */}
            <Link
              href="/jual"
              className={cn(buttonVariants({ size: "lg" }), "hidden md:inline-flex")}
            >
              <Plus className="size-4" />
              Jual Barang
            </Link>
          </div>
        </nav>
      </header>

      {/* Bottom tab bar: hanya di HP */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t bg-white md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-4">
          {menu.map(({ href, nama, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold",
                  aktif(href) ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="size-5" />
                {nama}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}