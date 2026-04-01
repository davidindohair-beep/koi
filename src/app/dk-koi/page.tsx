import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DK Koi — Struktur Kolam & Alur Bisnis",
  description:
    "Sistem manajemen kolam koi profesional — 3 lokasi, 24 unit kolam & aquarium",
};

// ============ DATA ============

const kolamFilter = [
  {
    kategori: "Indukan / Master",
    desc: "Ikan indukan utama untuk program penangkaran (breeding). Bisa dijual, tapi prioritas utama sebagai indukan.",
    icon: "crown",
    kolam: [{ nama: "Kolam 1", isi: "Indukan", ukuran: "50–80 cm" }],
  },
  {
    kategori: "Jumbo Size / Calon Indukan",
    desc: "Ikan ukuran besar yang siap jual sekaligus bahan calon indukan yang masih diseleksi.",
    icon: "star",
    kolam: [
      { nama: "Kolam 2", isi: "Jumbo / Calon Indukan", ukuran: "50–80 cm", harga: "Rp 2jt – 10jt" },
      { nama: "Kolam 3", isi: "Jumbo / Calon Indukan", ukuran: "50–80 cm", harga: "Rp 2jt – 10jt" },
      { nama: "Kolam 4", isi: "Jumbo / Calon Indukan", ukuran: "50–80 cm", harga: "Rp 2jt – 10jt" },
    ],
  },
  {
    kategori: "Siap Kontes",
    desc: "Ikan yang dipersiapkan khusus untuk kompetisi/kontes koi.",
    icon: "trophy",
    kolam: [{ nama: "Kolam 5", isi: "Ikan siap kontes", ukuran: "30–60 cm" }],
  },
  {
    kategori: "Small Size",
    desc: "Ikan ukuran kecil yang bisa langsung dijual atau naik ke kolam Jumbo jika kualitas memenuhi.",
    icon: "fish",
    kolam: [
      { nama: "Kolam 6", isi: "Small size" },
      { nama: "Kolam 7", isi: "Small size" },
      { nama: "Kolam 8", isi: "Small size" },
      { nama: "Kolam 9", isi: "Small size" },
    ],
  },
  {
    kategori: "Penangkaran (Breeding)",
    desc: "Proses penangkaran/pemijahan dilakukan di dalam aquarium.",
    icon: "dna",
    kolam: [
      { nama: "Aquarium 1", isi: "Penangkaran" },
      { nama: "Aquarium 2", isi: "Penangkaran" },
      { nama: "Aquarium 3", isi: "Penangkaran" },
      { nama: "Aquarium 4", isi: "Penangkaran" },
      { nama: "Aquarium 5", isi: "Penangkaran" },
      { nama: "Aquarium 6", isi: "Penangkaran" },
      { nama: "Aquarium 7", isi: "Penangkaran" },
    ],
  },
];

const kolamTanah = [
  {
    lokasi: "Ds. Keramat",
    jumlah: 4,
    ukuranMasuk: "20 cm",
    target: "35–40 cm",
    durasi: "± 5 bulan",
  },
  {
    lokasi: "Ds. Penican",
    jumlah: 3,
    ukuranMasuk: "20 cm",
    target: "35–40 cm",
    durasi: "± 5 bulan",
  },
];

const grades = [
  { grade: "Show Quality", desc: "Kualitas terbaik, layak kontes & premium sale", color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/20" },
  { grade: "Grade A", desc: "Kualitas bagus, siap jual", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20" },
  { grade: "Grade B", desc: "Perlu pembesaran lebih lanjut", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20" },
];

const infrastruktur = [
  { lokasi: "Sukaraja", golongan: "Filter", jumlah: "10 kolam + 7 aquarium", fungsi: "Indukan, Jumbo, Kontes, Small, Pembesaran, Penangkaran" },
  { lokasi: "Ds. Keramat", golongan: "Tanah", jumlah: "4 kolam", fungsi: "Pembesaran grade bagus" },
  { lokasi: "Ds. Penican", golongan: "Tanah", jumlah: "3 kolam", fungsi: "Pembesaran grade bagus" },
];

// ============ ICON COMPONENTS ============

function IconCrown() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4l3 12h14l3-12-5 4-5-4-5 4z" />
      <path d="M5 16h14v2H5z" />
    </svg>
  );
}

function IconStar() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function IconTrophy() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 010-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 000-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22" />
      <path d="M18 2H6v7a6 6 0 0012 0V2z" />
    </svg>
  );
}

function IconFish() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.46-3.44 6-7 6-3.56 0-7.56-2.54-8.5-6z" />
      <path d="M18 12v.5" />
      <path d="M16 17.93a9.77 9.77 0 002 1.07" />
      <path d="M6.5 12c-1.5 0-4.5.5-5.5 2 1-1.5 4-2 5.5-2z" />
      <path d="M6.5 12c-1.5 0-4.5-.5-5.5-2 1 1.5 4 2 5.5 2z" />
    </svg>
  );
}

function IconDna() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 15c6.667-6 13.333 0 20-6" />
      <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
      <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
      <path d="M17 6l-2.5-2.5" />
      <path d="M14 8l-1-1" />
      <path d="M7 18l2.5 2.5" />
      <path d="M3.5 14.5l.5.5" />
      <path d="M20 9l.5.5" />
      <path d="M6.5 12.6l1 1" />
      <path d="M16.5 10.4l1 1" />
    </svg>
  );
}

function IconWater() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a7 7 0 007-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 007 7z" />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

const iconMap: Record<string, () => React.JSX.Element> = {
  crown: IconCrown,
  star: IconStar,
  trophy: IconTrophy,
  fish: IconFish,
  dna: IconDna,
};

// ============ SECTION COMPONENTS ============

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-[128px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 sm:py-32">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm text-blue-200 mb-8">
            <IconFish />
            <span>Sistem Manajemen Kolam Koi Profesional</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
            DK <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">KOI</span>
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100/80 max-w-2xl mx-auto mb-4">
            Struktur Kolam & Alur Bisnis
          </p>
          <p className="text-base text-blue-200/60 max-w-xl mx-auto mb-12">
            3 lokasi &middot; 17 kolam &middot; 7 aquarium &middot; 24 unit total
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              href="/dk-koi/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
              </svg>
              Buka Dashboard
            </Link>
            <Link
              href="/dk-koi/ikan"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 text-white font-medium text-sm transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.46-3.44 6-7 6-3.56 0-7.56-2.54-8.5-6z" />
                <path d="M18 12v.5" />
                <path d="M6.5 12c-1.5 0-4.5.5-5.5 2 1-1.5 4-2 5.5-2z" />
                <path d="M6.5 12c-1.5 0-4.5-.5-5.5-2 1 1.5 4 2 5.5 2z" />
              </svg>
              Data Ikan
            </Link>
            <Link
              href="/dk-koi/kolam"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 text-white font-medium text-sm transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22a7 7 0 007-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 007 7z" />
              </svg>
              Data Kolam
            </Link>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { value: "3", label: "Lokasi" },
              { value: "17", label: "Kolam" },
              { value: "7", label: "Aquarium" },
              { value: "24", label: "Total Unit" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-blue-200/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GambaranUmumSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <SectionTitle number="01" title="Gambaran Umum" />
      <p className="text-secondary text-lg mb-8 max-w-2xl">
        DK Koi memiliki <strong className="text-foreground">2 golongan kolam</strong> yang tersebar di <strong className="text-foreground">3 lokasi</strong>:
      </p>
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { lokasi: "Sukaraja", golongan: "Kolam Filter (Non-Tanah)", count: "10 kolam + 7 aquarium" },
          { lokasi: "Ds. Keramat", golongan: "Kolam Tanah", count: "4 kolam" },
          { lokasi: "Ds. Penican", golongan: "Kolam Tanah", count: "3 kolam" },
        ].map((item) => (
          <div key={item.lokasi} className="bg-card-bg rounded-2xl p-6 border border-separator/10">
            <div className="flex items-center gap-2 text-sm text-secondary mb-3">
              <IconMapPin />
              {item.lokasi}
            </div>
            <div className="font-semibold text-foreground mb-1">{item.golongan}</div>
            <div className="text-sm text-secondary">{item.count}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function KolamFilterSection() {
  return (
    <section className="bg-card-bg/50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle number="02" title="Kolam Filter — Sukaraja" />
        <p className="text-secondary text-lg mb-10 max-w-2xl">
          Kolam filter terbagi menjadi <strong className="text-foreground">5 kategori</strong> berdasarkan fungsi dan ukuran ikan.
        </p>

        <div className="space-y-6">
          {kolamFilter.map((kat, i) => {
            const Icon = iconMap[kat.icon];
            return (
              <div key={i} className="bg-background rounded-2xl border border-separator/10 overflow-hidden">
                <div className="p-6 sm:flex sm:items-start sm:gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4 sm:mb-0">
                    <Icon />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-medium text-secondary bg-card-bg px-2 py-1 rounded-md">Kategori {i + 1}</span>
                      <h3 className="font-semibold text-lg text-foreground">{kat.kategori}</h3>
                    </div>
                    <p className="text-secondary text-sm mb-4">{kat.desc}</p>

                    <div className="flex flex-wrap gap-2">
                      {kat.kolam.map((k) => (
                        <div key={k.nama} className="bg-card-bg rounded-xl px-4 py-3 text-sm border border-separator/10">
                          <div className="font-medium text-foreground">{k.nama}</div>
                          <div className="text-secondary text-xs mt-1">
                            {k.isi}
                            {"ukuran" in k && <span> &middot; {k.ukuran}</span>}
                            {"harga" in k && <span className="text-blue-500"> &middot; {k.harga}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Kolam 10 special */}
        <div className="mt-8 bg-background rounded-2xl border border-amber-500/20 overflow-hidden">
          <div className="bg-amber-500/5 px-6 py-4 border-b border-amber-500/10">
            <h3 className="font-semibold text-foreground">Kolam 10 — Pembesaran Khusus (Ikan Penjinak)</h3>
          </div>
          <div className="p-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-secondary">
                  <th className="pb-3 pr-4 font-medium">Jenis Ikan</th>
                  <th className="pb-3 pr-4 font-medium">Ukuran Masuk</th>
                  <th className="pb-3 pr-4 font-medium">Target</th>
                  <th className="pb-3 pr-4 font-medium">Durasi</th>
                  <th className="pb-3 pr-4 font-medium">Harga (15cm)</th>
                  <th className="pb-3 font-medium">Harga (35cm)</th>
                </tr>
              </thead>
              <tbody className="text-foreground">
                {["Karasi", "Cagoi", "Benigoi", "Red Karasi", "Kamurel"].map((ikan) => (
                  <tr key={ikan} className="border-t border-separator/10">
                    <td className="py-3 pr-4 font-medium">{ikan}</td>
                    <td className="py-3 pr-4">15 cm</td>
                    <td className="py-3 pr-4">35 cm</td>
                    <td className="py-3 pr-4">± 3 bulan</td>
                    <td className="py-3 pr-4 text-secondary">Rp 80rb – 100rb</td>
                    <td className="py-3 text-blue-500 font-medium">Rp 500rb – 1jt</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function KolamTanahSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <SectionTitle number="03" title="Kolam Tanah — Pembesaran" />
      <p className="text-secondary text-lg mb-10 max-w-2xl">
        Kolam pembesaran untuk hasil sortir grade bagus, tersebar di 2 lokasi.
      </p>
      <div className="grid sm:grid-cols-2 gap-6">
        {kolamTanah.map((item) => (
          <div key={item.lokasi} className="bg-card-bg rounded-2xl p-6 border border-separator/10">
            <div className="flex items-center gap-2 text-emerald-500 mb-4">
              <IconWater />
              <h3 className="font-semibold text-lg text-foreground">{item.lokasi}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-3xl font-bold text-foreground">{item.jumlah}</div>
                <div className="text-sm text-secondary">Kolam</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">{item.durasi}</div>
                <div className="text-sm text-secondary">Durasi</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-secondary bg-background rounded-xl px-4 py-3">
              <span>{item.ukuranMasuk}</span>
              <IconArrowRight />
              <span className="text-foreground font-medium">{item.target}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AlurSortirSection() {
  return (
    <section className="bg-card-bg/50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle number="04" title="Alur Sortir & Grading" />

        {/* Flow */}
        <div className="bg-background rounded-2xl border border-separator/10 p-6 sm:p-8 mb-10 max-w-2xl">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center text-sm font-bold">1</div>
              <span className="text-foreground font-medium">Ikan Masuk (Borong / Panen)</span>
            </div>
            <div className="ml-4 border-l-2 border-separator/20 h-6" />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center text-sm font-bold">2</div>
              <span className="text-foreground font-medium">Proses Sortir</span>
              <span className="text-xs text-secondary bg-card-bg px-2 py-1 rounded-md">Ikan mulai mendapat harga per ekor</span>
            </div>
            <div className="ml-4 border-l-2 border-separator/20 h-6" />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm font-bold">3</div>
              <span className="text-foreground font-medium">Distribusi ke Kolam sesuai Grade</span>
            </div>
          </div>
        </div>

        {/* Grades */}
        <h3 className="font-semibold text-lg text-foreground mb-4">Sistem Grading</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {grades.map((g, i) => (
            <div key={g.grade} className={`rounded-2xl p-6 border ${g.bg}`}>
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-2xl font-bold ${g.color}`}>#{i + 1}</span>
              </div>
              <div className="font-semibold text-foreground mb-1">{g.grade}</div>
              <div className="text-sm text-secondary">{g.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AsalUsulSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <SectionTitle number="05" title="Asal-Usul Ikan" />
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-card-bg rounded-2xl p-6 border border-separator/10">
          <div className="text-xs font-medium text-blue-500 bg-blue-500/10 px-2 py-1 rounded-md inline-block mb-4">Jalur 1</div>
          <h3 className="font-semibold text-lg text-foreground mb-2">Pembelian dari Supplier</h3>
          <p className="text-sm text-secondary mb-4">
            Pembelian dengan sistem borong (bukan per ekor). Pencatatan menggunakan total ekor + subtotal harga borong.
          </p>
          <div className="text-sm space-y-2 text-secondary">
            {["Nama Supplier", "Nomor (ID)", "Lokasi", "Total Jumlah", "Subtotal Harga"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card-bg rounded-2xl p-6 border border-separator/10">
          <div className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md inline-block mb-4">Jalur 2</div>
          <h3 className="font-semibold text-lg text-foreground mb-2">Hasil Pembesaran Sendiri</h3>
          <p className="text-sm text-secondary">
            Ikan yang dibesarkan di kolam tanah (Ds. Keramat / Ds. Penican) dan sudah mencapai ukuran target. Alur selanjutnya sama dengan jalur pembelian dari supplier.
          </p>
        </div>
      </div>
    </section>
  );
}

function LogikStokSection() {
  return (
    <section className="bg-card-bg/50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle number="06" title="Logika Stok & Monitoring" />
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {[
            { event: "Pembelian", dampak: "Stok bertambah", icon: "+", color: "text-emerald-500 bg-emerald-500/10" },
            { event: "Penjualan", dampak: "Stok berkurang", icon: "-", color: "text-red-400 bg-red-400/10" },
            { event: "Penyortiran", dampak: "Redistribusi stok", icon: "~", color: "text-blue-500 bg-blue-500/10" },
          ].map((item) => (
            <div key={item.event} className="bg-background rounded-2xl p-6 border border-separator/10">
              <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-xl font-bold mb-4`}>
                {item.icon}
              </div>
              <div className="font-semibold text-foreground mb-1">{item.event}</div>
              <div className="text-sm text-secondary">{item.dampak}</div>
            </div>
          ))}
        </div>

        {/* ML Service */}
        <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl p-6 sm:p-8 border border-blue-500/20">
          <h3 className="font-semibold text-lg text-foreground mb-2">ML Service</h3>
          <p className="text-sm text-secondary mb-4">Seluruh cashflow DK Koi dimonitor oleh ML Service terintegrasi:</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Monitoring arus masuk (pembelian/panen)",
              "Monitoring arus keluar (penjualan)",
              "Analisis performa per kolam & per grade",
              "Prediksi stok & revenue",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RingkasanSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <SectionTitle number="07" title="Ringkasan Infrastruktur" />
      <div className="bg-card-bg rounded-2xl border border-separator/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-secondary border-b border-separator/10">
                <th className="p-4 font-medium">Lokasi</th>
                <th className="p-4 font-medium">Golongan</th>
                <th className="p-4 font-medium">Jumlah</th>
                <th className="p-4 font-medium">Fungsi Utama</th>
              </tr>
            </thead>
            <tbody className="text-foreground">
              {infrastruktur.map((item) => (
                <tr key={item.lokasi} className="border-t border-separator/10">
                  <td className="p-4 font-medium">{item.lokasi}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-md ${item.golongan === "Filter" ? "bg-blue-500/10 text-blue-500" : "bg-emerald-500/10 text-emerald-500"}`}>
                      {item.golongan}
                    </span>
                  </td>
                  <td className="p-4">{item.jumlah}</td>
                  <td className="p-4 text-secondary">{item.fungsi}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-separator/20 bg-card-bg font-semibold">
                <td className="p-4">TOTAL</td>
                <td className="p-4">—</td>
                <td className="p-4 text-blue-500">17 kolam + 7 aquarium = 24 unit</td>
                <td className="p-4">—</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-sm font-mono text-blue-500">{number}</span>
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{title}</h2>
    </div>
  );
}

// ============ PAGE ============

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-separator/10">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <Link href="/dk-koi" className="text-lg font-bold text-foreground">
          DK <span className="text-blue-500">KOI</span>
        </Link>
        <nav className="flex items-center gap-1">
          {[
            { href: "/dk-koi/dashboard", label: "Dashboard" },
            { href: "/dk-koi/kolam", label: "Kolam" },
            { href: "/dk-koi/ikan", label: "Ikan" },
            { href: "/dk-koi/pembelian", label: "Pembelian" },
            { href: "/dk-koi/penjualan", label: "Penjualan" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 text-sm text-secondary hover:text-foreground hover:bg-card-bg rounded-lg transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default function DKKoiPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <GambaranUmumSection />
      <KolamFilterSection />
      <KolamTanahSection />
      <AsalUsulSection />
      <AlurSortirSection />
      <LogikStokSection />
      <RingkasanSection />

      {/* Footer */}
      <footer className="border-t border-separator/10 py-8 text-center text-sm text-secondary">
        <div className="max-w-6xl mx-auto px-6">
          DK Koi &mdash; Struktur Kolam & Alur Bisnis
        </div>
      </footer>
    </main>
  );
}
