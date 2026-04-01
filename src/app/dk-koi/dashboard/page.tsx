"use client";

import InventoryLayout from "../inventory-layout";
import { kolamData, ikanData, pembelianData, penjualanData, formatRupiah, gradeLabel, gradeColor } from "../data";

export default function DashboardPage() {
  const totalIkan = ikanData.filter((i) => i.status === "DI_KOLAM").length;
  const totalKolam = kolamData.length;
  const totalPembelian = pembelianData.reduce((sum, p) => sum + p.subtotal, 0);
  const totalPenjualan = penjualanData.reduce((sum, p) => sum + p.total, 0);

  // Grade distribution
  const gradeCount = ikanData.reduce(
    (acc, i) => {
      if (i.status === "DI_KOLAM") acc[i.grade] = (acc[i.grade] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  // Per lokasi
  const lokasiStats = [
    { nama: "Sukaraja", ikan: ikanData.filter((i) => i.lokasi === "Sukaraja" && i.status === "DI_KOLAM").length, kolam: kolamData.filter((k) => k.lokasi === "Sukaraja").length },
    { nama: "Ds. Keramat", ikan: ikanData.filter((i) => i.lokasi === "Ds. Keramat" && i.status === "DI_KOLAM").length, kolam: kolamData.filter((k) => k.lokasi === "Ds. Keramat").length },
    { nama: "Ds. Penican", ikan: ikanData.filter((i) => i.lokasi === "Ds. Penican" && i.status === "DI_KOLAM").length, kolam: kolamData.filter((k) => k.lokasi === "Ds. Penican").length },
  ];

  // Recent activity
  const recentPembelian = [...pembelianData].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 3);
  const recentPenjualan = [...penjualanData].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 3);

  return (
    <InventoryLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-secondary text-sm mt-1">Overview stok & performa DK Koi</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Ikan" value={totalIkan.toString()} sub="ekor di kolam" color="text-blue-500" bg="bg-blue-500/10" />
        <StatCard label="Total Kolam" value={totalKolam.toString()} sub="unit aktif" color="text-emerald-500" bg="bg-emerald-500/10" />
        <StatCard label="Pembelian" value={formatRupiah(totalPembelian)} sub="bulan ini" color="text-amber-500" bg="bg-amber-500/10" />
        <StatCard label="Penjualan" value={formatRupiah(totalPenjualan)} sub="bulan ini" color="text-purple-500" bg="bg-purple-500/10" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Per lokasi */}
        <div className="lg:col-span-2 bg-card-bg rounded-2xl border border-separator/10 p-6">
          <h2 className="font-semibold text-foreground mb-4">Stok per Lokasi</h2>
          <div className="space-y-4">
            {lokasiStats.map((lok) => (
              <div key={lok.nama} className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium text-foreground">{lok.nama}</div>
                <div className="flex-1 bg-background rounded-full h-8 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center px-3"
                    style={{ width: `${Math.max((lok.ikan / totalIkan) * 100, 10)}%` }}
                  >
                    <span className="text-xs font-bold text-white whitespace-nowrap">{lok.ikan} ekor</span>
                  </div>
                </div>
                <div className="text-xs text-secondary w-20 text-right">{lok.kolam} kolam</div>
              </div>
            ))}
          </div>
        </div>

        {/* Grade distribution */}
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-6">
          <h2 className="font-semibold text-foreground mb-4">Distribusi Grade</h2>
          <div className="space-y-3">
            {(["SHOW_QUALITY", "GRADE_A", "GRADE_B", "BELUM_SORTIR"] as const).map((grade) => (
              <div key={grade} className="flex items-center justify-between">
                <span className={`text-xs font-medium px-2 py-1 rounded-md ${gradeColor(grade)}`}>
                  {gradeLabel(grade)}
                </span>
                <span className="text-sm font-bold text-foreground">{gradeCount[grade] || 0}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-separator/10 flex items-center justify-between">
            <span className="text-sm text-secondary">Total</span>
            <span className="text-sm font-bold text-foreground">{totalIkan}</span>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-6">
          <h2 className="font-semibold text-foreground mb-4">Pembelian Terbaru</h2>
          <div className="space-y-3">
            {recentPembelian.map((p) => (
              <div key={p.id} className="flex items-center justify-between bg-background rounded-xl px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-foreground">
                    {p.asal === "SUPPLIER" ? p.supplier : "Panen Sendiri"}
                  </div>
                  <div className="text-xs text-secondary">{p.tanggal} &middot; {p.totalEkor} ekor</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-foreground">{formatRupiah(p.subtotal)}</div>
                  <span className={`text-xs px-2 py-0.5 rounded-md ${p.sudahSortir ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}>
                    {p.sudahSortir ? "Sudah sortir" : "Belum sortir"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card-bg rounded-2xl border border-separator/10 p-6">
          <h2 className="font-semibold text-foreground mb-4">Penjualan Terbaru</h2>
          <div className="space-y-3">
            {recentPenjualan.map((p) => (
              <div key={p.id} className="flex items-center justify-between bg-background rounded-xl px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-foreground">{p.pembeli}</div>
                  <div className="text-xs text-secondary">{p.tanggal} &middot; {p.channel} &middot; {p.ikan.length} ekor</div>
                </div>
                <div className="text-sm font-bold text-emerald-500">{formatRupiah(p.total)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </InventoryLayout>
  );
}

function StatCard({ label, value, sub, color, bg }: { label: string; value: string; sub: string; color: string; bg: string }) {
  return (
    <div className="bg-card-bg rounded-2xl border border-separator/10 p-5">
      <div className={`w-10 h-10 rounded-xl ${bg} ${color} flex items-center justify-center mb-3 text-lg font-bold`}>
        {label[0]}
      </div>
      <div className="text-xs text-secondary mb-1">{label}</div>
      <div className="text-xl font-bold text-foreground">{value}</div>
      <div className="text-xs text-secondary mt-1">{sub}</div>
    </div>
  );
}
