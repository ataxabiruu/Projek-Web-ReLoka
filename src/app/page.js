import { redirect } from "next/navigation";
// import { ambilSession } from "@/lib/session";
// import KartuPilihPeran from "@/components/KartuPilihPeran";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "reloka | Pilih Peran Masuk",
  description: "Marketplace fashion preloved multi-penjual yang terhubung langsung lewat WhatsApp.",
};

export default async function HalamanAwal() {
  redirect("/beranda");

  // const session = await ambilSession();

  // if (session) {
  //   redirect(session.peranAktif === "penjual" ? "/penjual" : "/pembeli");
  // }

  /*
  return (
    <main className="flex min-h-screen flex-col justify-between bg-[#FAF7F2] px-4 py-10 text-[#292929] sm:px-6 sm:py-14">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center">
        {/* Header Logo & Tagline * /}
        <header className="mb-10 text-center sm:mb-12">
          <div className="mb-3 inline-flex items-center rounded-full border border-[#E5DED8] bg-[#F3EBE6] px-3.5 py-1 text-xs font-semibold text-[#581626]">
            Marketplace Preloved Multi-Penjual
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#7A1F32] sm:text-5xl">
            reloka<span className="text-[#292929]">.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6E625E] sm:text-base">
            Temukan fashion preloved pilihan atau kelola tokomu sendiri, transaksi langsung lewat WhatsApp.
          </p>
        </header>

        {/* Dua Kartu Besar Pemilihan Peran * /}
        {/* <KartuPilihPeran /> * /}
      </div>

      {/* Footer Kecil * /}
      <footer className="mt-12 text-center text-xs font-medium text-[#858585]">
        ReLoka v1.0
      </footer>
    </main>
  );
  */
}
