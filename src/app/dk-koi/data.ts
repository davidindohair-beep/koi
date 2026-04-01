// Mock data — nanti diganti dengan fetch dari database

export type Lokasi = {
  id: string;
  nama: string;
};

export type Kolam = {
  id: string;
  nama: string;
  golongan: "FILTER" | "TANAH";
  kategori: string;
  lokasiId: string;
  lokasi: string;
  jumlahIkan: number;
};

export type Ikan = {
  id: string;
  kode: string;
  jenis: string;
  ukuran: number;
  grade: "SHOW_QUALITY" | "GRADE_A" | "GRADE_B" | "BELUM_SORTIR";
  status: "DI_KOLAM" | "TERJUAL" | "MATI";
  hargaBeli: number;
  hargaJual: number | null;
  kolamId: string;
  kolam: string;
  lokasi: string;
};

export type Pembelian = {
  id: string;
  tanggal: string;
  asal: "SUPPLIER" | "PANEN_SENDIRI";
  supplier: string | null;
  totalEkor: number;
  subtotal: number;
  sudahSortir: boolean;
};

export type Penjualan = {
  id: string;
  tanggal: string;
  channel: string;
  pembeli: string;
  ikan: { kode: string; jenis: string; ukuran: number; harga: number }[];
  total: number;
};

// ============ LOKASI ============
export const lokasiData: Lokasi[] = [
  { id: "lok1", nama: "Sukaraja" },
  { id: "lok2", nama: "Ds. Keramat" },
  { id: "lok3", nama: "Ds. Penican" },
];

// ============ KOLAM ============
export const kolamData: Kolam[] = [
  { id: "k1", nama: "Kolam 1", golongan: "FILTER", kategori: "Indukan", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 8 },
  { id: "k2", nama: "Kolam 2", golongan: "FILTER", kategori: "Jumbo", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 12 },
  { id: "k3", nama: "Kolam 3", golongan: "FILTER", kategori: "Jumbo", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 15 },
  { id: "k4", nama: "Kolam 4", golongan: "FILTER", kategori: "Jumbo", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 10 },
  { id: "k5", nama: "Kolam 5", golongan: "FILTER", kategori: "Kontes", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 6 },
  { id: "k6", nama: "Kolam 6", golongan: "FILTER", kategori: "Small", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 25 },
  { id: "k7", nama: "Kolam 7", golongan: "FILTER", kategori: "Small", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 30 },
  { id: "k8", nama: "Kolam 8", golongan: "FILTER", kategori: "Small", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 18 },
  { id: "k9", nama: "Kolam 9", golongan: "FILTER", kategori: "Small", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 22 },
  { id: "k10", nama: "Kolam 10", golongan: "FILTER", kategori: "Pembesaran", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 35 },
  { id: "a1", nama: "Aquarium 1", golongan: "FILTER", kategori: "Penangkaran", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 4 },
  { id: "a2", nama: "Aquarium 2", golongan: "FILTER", kategori: "Penangkaran", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 3 },
  { id: "a3", nama: "Aquarium 3", golongan: "FILTER", kategori: "Penangkaran", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 5 },
  { id: "a4", nama: "Aquarium 4", golongan: "FILTER", kategori: "Penangkaran", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 2 },
  { id: "a5", nama: "Aquarium 5", golongan: "FILTER", kategori: "Penangkaran", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 4 },
  { id: "a6", nama: "Aquarium 6", golongan: "FILTER", kategori: "Penangkaran", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 0 },
  { id: "a7", nama: "Aquarium 7", golongan: "FILTER", kategori: "Penangkaran", lokasiId: "lok1", lokasi: "Sukaraja", jumlahIkan: 3 },
  { id: "kt1", nama: "Kolam 1", golongan: "TANAH", kategori: "Pembesaran", lokasiId: "lok2", lokasi: "Ds. Keramat", jumlahIkan: 40 },
  { id: "kt2", nama: "Kolam 2", golongan: "TANAH", kategori: "Pembesaran", lokasiId: "lok2", lokasi: "Ds. Keramat", jumlahIkan: 35 },
  { id: "kt3", nama: "Kolam 3", golongan: "TANAH", kategori: "Pembesaran", lokasiId: "lok2", lokasi: "Ds. Keramat", jumlahIkan: 42 },
  { id: "kt4", nama: "Kolam 4", golongan: "TANAH", kategori: "Pembesaran", lokasiId: "lok2", lokasi: "Ds. Keramat", jumlahIkan: 38 },
  { id: "kp1", nama: "Kolam 1", golongan: "TANAH", kategori: "Pembesaran", lokasiId: "lok3", lokasi: "Ds. Penican", jumlahIkan: 30 },
  { id: "kp2", nama: "Kolam 2", golongan: "TANAH", kategori: "Pembesaran", lokasiId: "lok3", lokasi: "Ds. Penican", jumlahIkan: 28 },
  { id: "kp3", nama: "Kolam 3", golongan: "TANAH", kategori: "Pembesaran", lokasiId: "lok3", lokasi: "Ds. Penican", jumlahIkan: 32 },
];

// ============ IKAN ============
const jenisIkan = ["Kohaku", "Sanke", "Showa", "Tancho", "Asagi", "Shusui", "Karasi", "Cagoi", "Benigoi", "Ogon", "Bekko", "Utsuri"];
const gradeList: Ikan["grade"][] = ["SHOW_QUALITY", "GRADE_A", "GRADE_B", "BELUM_SORTIR"];

function generateIkan(): Ikan[] {
  const result: Ikan[] = [];
  let idx = 1;
  for (const kolam of kolamData) {
    for (let i = 0; i < kolam.jumlahIkan; i++) {
      const grade = gradeList[Math.floor(Math.random() * gradeList.length)];
      const jenis = jenisIkan[Math.floor(Math.random() * jenisIkan.length)];
      const ukuran = kolam.kategori === "Indukan" || kolam.kategori === "Jumbo"
        ? 50 + Math.floor(Math.random() * 30)
        : kolam.kategori === "Kontes"
          ? 30 + Math.floor(Math.random() * 30)
          : 10 + Math.floor(Math.random() * 25);
      const hargaBeli = ukuran > 50 ? 2000000 + Math.floor(Math.random() * 8000000) : 100000 + Math.floor(Math.random() * 900000);
      result.push({
        id: `ikan-${idx}`,
        kode: `DK-${String(idx).padStart(4, "0")}`,
        jenis,
        ukuran,
        grade,
        status: "DI_KOLAM",
        hargaBeli,
        hargaJual: grade === "SHOW_QUALITY" ? hargaBeli * 3 : grade === "GRADE_A" ? hargaBeli * 2 : null,
        kolamId: kolam.id,
        kolam: kolam.nama,
        lokasi: kolam.lokasi,
      });
      idx++;
    }
  }
  return result;
}

export const ikanData: Ikan[] = generateIkan();

// ============ PEMBELIAN ============
export const pembelianData: Pembelian[] = [
  { id: "pb1", tanggal: "2026-03-15", asal: "SUPPLIER", supplier: "Pak Harto - Blitar", totalEkor: 25, subtotal: 25000000, sudahSortir: true },
  { id: "pb2", tanggal: "2026-03-20", asal: "SUPPLIER", supplier: "Bu Sari - Sukabumi", totalEkor: 30, subtotal: 18000000, sudahSortir: true },
  { id: "pb3", tanggal: "2026-03-25", asal: "PANEN_SENDIRI", supplier: null, totalEkor: 40, subtotal: 0, sudahSortir: false },
  { id: "pb4", tanggal: "2026-03-28", asal: "SUPPLIER", supplier: "Pak Joko - Kediri", totalEkor: 15, subtotal: 35000000, sudahSortir: false },
];

// ============ PENJUALAN ============
export const penjualanData: Penjualan[] = [
  { id: "pj1", tanggal: "2026-03-18", channel: "Tokopedia", pembeli: "Andi", ikan: [{ kode: "DK-0050", jenis: "Kohaku", ukuran: 35, harga: 3500000 }], total: 3500000 },
  { id: "pj2", tanggal: "2026-03-22", channel: "Instagram", pembeli: "Budi", ikan: [{ kode: "DK-0032", jenis: "Sanke", ukuran: 55, harga: 5000000 }, { kode: "DK-0044", jenis: "Showa", ukuran: 60, harga: 4500000 }], total: 9500000 },
  { id: "pj3", tanggal: "2026-03-27", channel: "Langsung", pembeli: "Pak Dedi", ikan: [{ kode: "DK-0071", jenis: "Tancho", ukuran: 70, harga: 8000000 }], total: 8000000 },
  { id: "pj4", tanggal: "2026-03-29", channel: "WhatsApp", pembeli: "Rina", ikan: [{ kode: "DK-0088", jenis: "Ogon", ukuran: 25, harga: 1200000 }, { kode: "DK-0091", jenis: "Bekko", ukuran: 20, harga: 900000 }], total: 2100000 },
];

// ============ HELPERS ============
export function formatRupiah(n: number): string {
  return "Rp" + new Intl.NumberFormat("id-ID", { minimumFractionDigits: 0 }).format(n);
}

export function gradeLabel(grade: Ikan["grade"]): string {
  const map: Record<Ikan["grade"], string> = {
    SHOW_QUALITY: "Show Quality",
    GRADE_A: "Grade A",
    GRADE_B: "Grade B",
    BELUM_SORTIR: "Belum Sortir",
  };
  return map[grade];
}

export function gradeColor(grade: Ikan["grade"]): string {
  const map: Record<Ikan["grade"], string> = {
    SHOW_QUALITY: "text-amber-500 bg-amber-500/10",
    GRADE_A: "text-blue-500 bg-blue-500/10",
    GRADE_B: "text-emerald-500 bg-emerald-500/10",
    BELUM_SORTIR: "text-gray-400 bg-gray-400/10",
  };
  return map[grade];
}
