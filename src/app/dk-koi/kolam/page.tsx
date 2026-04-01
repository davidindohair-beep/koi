"use client";

import { useState } from "react";
import InventoryLayout from "../inventory-layout";
import { kolamData, ikanData, lokasiData, formatRupiah, gradeLabel, gradeColor } from "../data";
import type { Kolam } from "../data";

export default function KolamPage() {
  const [filterLokasi, setFilterLokasi] = useState("semua");
  const [filterGolongan, setFilterGolongan] = useState("semua");
  const [selectedKolam, setSelectedKolam] = useState<Kolam | null>(null);

  const filtered = kolamData.filter((k) => {
    if (filterLokasi !== "semua" && k.lokasiId !== filterLokasi) return false;
    if (filterGolongan !== "semua" && k.golongan !== filterGolongan) return false;
    return true;
  });

  const detailIkan = selectedKolam
    ? ikanData.filter((i) => i.kolamId === selectedKolam.id && i.status === "DI_KOLAM")
    : [];

  return (
    <InventoryLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Kolam</h1>
          <p className="text-secondary text-sm mt-1">{kolamData.length} unit kolam & aquarium</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <select
          value={filterLokasi}
          onChange={(e) => setFilterLokasi(e.target.value)}
          className="bg-card-bg border border-separator/10 rounded-xl px-4 py-2 text-sm text-foreground"
        >
          <option value="semua">Semua Lokasi</option>
          {lokasiData.map((l) => (
            <option key={l.id} value={l.id}>{l.nama}</option>
          ))}
        </select>
        <select
          value={filterGolongan}
          onChange={(e) => setFilterGolongan(e.target.value)}
          className="bg-card-bg border border-separator/10 rounded-xl px-4 py-2 text-sm text-foreground"
        >
          <option value="semua">Semua Golongan</option>
          <option value="FILTER">Kolam Filter</option>
          <option value="TANAH">Kolam Tanah</option>
        </select>
      </div>

      {/* Kolam grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((kolam) => {
          const ikanDiKolam = ikanData.filter((i) => i.kolamId === kolam.id && i.status === "DI_KOLAM");
          const showQ = ikanDiKolam.filter((i) => i.grade === "SHOW_QUALITY").length;
          const gradeA = ikanDiKolam.filter((i) => i.grade === "GRADE_A").length;
          const gradeB = ikanDiKolam.filter((i) => i.grade === "GRADE_B").length;
          const belum = ikanDiKolam.filter((i) => i.grade === "BELUM_SORTIR").length;

          return (
            <div
              key={kolam.id}
              onClick={() => setSelectedKolam(kolam)}
              className="bg-card-bg rounded-2xl border border-separator/10 p-5 hover:border-blue-500/30 transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-foreground">{kolam.nama}</h3>
                <span className={`text-xs px-2 py-1 rounded-md ${kolam.golongan === "FILTER" ? "bg-blue-500/10 text-blue-500" : "bg-emerald-500/10 text-emerald-500"}`}>
                  {kolam.golongan === "FILTER" ? "Filter" : "Tanah"}
                </span>
              </div>
              <div className="text-xs text-secondary mb-1">{kolam.lokasi}</div>
              <div className="text-xs text-secondary mb-4">{kolam.kategori}</div>

              <div className="text-3xl font-bold text-foreground mb-1">{ikanDiKolam.length}</div>
              <div className="text-xs text-secondary mb-3">ekor</div>

              {ikanDiKolam.length > 0 && (
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 flex-wrap">
                    {showQ > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500">SQ:{showQ}</span>}
                    {gradeA > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500">A:{gradeA}</span>}
                    {gradeB > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500">B:{gradeB}</span>}
                    {belum > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-400/10 text-gray-400">?:{belum}</span>}
                  </div>
                  <span className="text-[10px] text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                    Lihat Detail →
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedKolam && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelectedKolam(null)}>
          <div className="bg-background rounded-2xl border border-separator/10 max-w-3xl w-full max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-separator/10">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-xl font-bold text-foreground">{selectedKolam.nama}</h2>
                  <span className={`text-xs px-2 py-1 rounded-md ${selectedKolam.golongan === "FILTER" ? "bg-blue-500/10 text-blue-500" : "bg-emerald-500/10 text-emerald-500"}`}>
                    {selectedKolam.golongan === "FILTER" ? "Filter" : "Tanah"}
                  </span>
                </div>
                <p className="text-sm text-secondary">{selectedKolam.lokasi} · {selectedKolam.kategori}</p>
              </div>
              <button onClick={() => setSelectedKolam(null)} className="p-2 text-secondary hover:text-foreground rounded-lg hover:bg-card-bg transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-3 p-6 border-b border-separator/10">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{detailIkan.length}</div>
                <div className="text-[10px] text-secondary">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-500">{detailIkan.filter((i) => i.grade === "SHOW_QUALITY").length}</div>
                <div className="text-[10px] text-secondary">Show Quality</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-500">{detailIkan.filter((i) => i.grade === "GRADE_A").length}</div>
                <div className="text-[10px] text-secondary">Grade A</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-500">{detailIkan.filter((i) => i.grade === "GRADE_B").length}</div>
                <div className="text-[10px] text-secondary">Grade B</div>
              </div>
            </div>

            {/* Ikan table */}
            <div className="flex-1 overflow-y-auto">
              {detailIkan.length === 0 ? (
                <div className="p-12 text-center text-secondary text-sm">Kolam ini kosong</div>
              ) : (
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-background">
                    <tr className="text-left text-secondary border-b border-separator/10">
                      <th className="px-6 py-3 font-medium">Kode</th>
                      <th className="px-6 py-3 font-medium">Jenis</th>
                      <th className="px-6 py-3 font-medium text-center">Ukuran</th>
                      <th className="px-6 py-3 font-medium">Grade</th>
                      <th className="px-6 py-3 font-medium text-right">Harga Beli</th>
                      <th className="px-6 py-3 font-medium text-right">Harga Jual</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailIkan.map((ikan) => (
                      <tr key={ikan.id} className="border-t border-separator/10 hover:bg-card-bg transition-colors">
                        <td className="px-6 py-3 font-mono font-medium text-foreground">{ikan.kode}</td>
                        <td className="px-6 py-3 text-foreground">{ikan.jenis}</td>
                        <td className="px-6 py-3 text-center text-foreground">{ikan.ukuran} cm</td>
                        <td className="px-6 py-3">
                          <span className={`text-xs font-medium px-2 py-1 rounded-md ${gradeColor(ikan.grade)}`}>
                            {gradeLabel(ikan.grade)}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-right text-secondary">{formatRupiah(ikan.hargaBeli)}</td>
                        <td className="px-6 py-3 text-right font-medium text-foreground">
                          {ikan.hargaJual ? formatRupiah(ikan.hargaJual) : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Footer summary */}
            {detailIkan.length > 0 && (
              <div className="flex items-center justify-between p-6 border-t border-separator/10 bg-card-bg/50">
                <div className="text-sm text-secondary">
                  {detailIkan.length} ekor · Ukuran {Math.min(...detailIkan.map((i) => i.ukuran))}–{Math.max(...detailIkan.map((i) => i.ukuran))} cm
                </div>
                <div className="text-sm">
                  <span className="text-secondary">Total Nilai Beli: </span>
                  <span className="font-bold text-foreground">{formatRupiah(detailIkan.reduce((sum, i) => sum + i.hargaBeli, 0))}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </InventoryLayout>
  );
}
