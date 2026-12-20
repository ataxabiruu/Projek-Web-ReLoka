import Link from "next/link";
import Image from "next/image";
import { Shirt, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export default function KartuProduk({ item }) {
  const harga = item.harga.toLocaleString("id-ID");
  const pesan = encodeURIComponent(`Halo, saya tertarik dengan ${item.nama} di ReLoka.`);

  return (
    <Card className="group overflow-hidden border-0 shadow-sm transition hover:shadow-md">
      <Link href={`/produk/${item.id}`}>
        <div className="relative aspect-square overflow-hidden bg-secondary">
          {item.gambar ? (
            <Image src={item.gambar} alt={item.nama} fill className="object-cover transition group-hover:scale-105" />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Shirt className="size-16 text-primary/25" strokeWidth={1.2} />
            </div>
          )}
          {item.kondisi && (
            <Badge className="absolute left-3 top-3" variant="secondary">{item.kondisi}</Badge>
          )}
        </div>
      </Link>

      <CardContent className="space-y-3 p-4">
        <div>
          <p className="text-xs text-muted-foreground">{item.kategori} · Ukuran {item.ukuran || "-"}</p>
          <h3 className="line-clamp-1 font-semibold">{item.nama}</h3>
          <p className="text-lg font-extrabold text-primary">Rp {harga}</p>
        </div>

        {item.wa && (
          <a
            href={`https://wa.me/${item.wa}?text=${pesan}`}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "outline", className: "w-full" })}
          >
            <MessageCircle className="size-4" />
            Chat Penjual
          </a>
        )}
      </CardContent>
    </Card>
  );
}