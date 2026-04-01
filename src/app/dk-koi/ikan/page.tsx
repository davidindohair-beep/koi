"use client";

import { useState } from "react";
import InventoryLayout from "../inventory-layout";
import { ikanData, kolamData, formatRupiah, gradeLabel, gradeColor } from "../data";
import type { Ikan } from "../data";

const jenisOptions = ["Kohaku", "Sanke", "Showa", "Tancho", "Asagi", "Shusui", "Karasi", "Cagoi", "Benigoi", "Ogon", "Bekko", "Utsuri"];
const gradeOptions: Ikan["grade"][] = ["SHOW_QUALITY", "GRADE_A", "GRADE_B", "BELUM_SORTIR"];

export default function IkanPage() {
  const [search, setSearch] = useState("");
  const [filterGrade, setFilterGrade] = useState("semua");
  const [filterLokasi, setFilterLokasi] = useState("semua");
  const [selectedIkan, setSelectedIkan] = useState<Ikan | null>(null);
  const [editIkan, setEditIkan] = useState<Ikan | null>(null);
  const [deleteIkan, setDeleteIkan] = useState<Ikan | null>(null);

  const diKolam = ikanData.filter((i) => i.status === "DI_KOLAM");
  const filtered = diKolam.filter((i) => {
    if (search && !i.kode.toLowerCase().includes(search.toLowerCase()) && !i.jenis.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterGrade !== "semua" && i.grade !== filterGrade) return false;
    if (filterLokasi !== "semua" && i.lokasi !== filterLokasi) return false;
    return true;
  });

  return (
    <InventoryLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Ikan</h1>
          <p className="text-secondary text-sm mt-1">{diKolam.length} ekor di kolam</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Cari kode / jenis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-card-bg border border-separator/10 rounded-xl px-4 py-2 text-sm text-foreground w-64 placeholder:text-secondary"
        />
        <select
          value={filterGrade}
          onChange={(e) => setFilterGrade(e.target.value)}
          className="bg-card-bg border border-separator/10 rounded-xl px-4 py-2 text-sm text-foreground"
        >
          <option value="semua">Semua Grade</option>
          <option value="SHOW_QUALITY">Show Quality</option>
          <option value="GRADE_A">Grade A</option>
          <option value="GRADE_B">Grade B</option>
          <option value="BELUM_SORTIR">Belum Sortir</option>
        </select>
        <select
          value={filterLokasi}
          onChange={(e) => setFilterLokasi(e.target.value)}
          className="bg-card-bg border border-separator/10 rounded-xl px-4 py-2 text-sm text-foreground"
        >
          <option value="semua">Semua Lokasi</option>
          <option value="Sukaraja">Sukaraja</option>
          <option value="Ds. Keramat">Ds. Keramat</option>
          <option value="Ds. Penican">Ds. Penican</option>
        </select>
        <div className="ml-auto text-sm text-secondary self-center">
          {filtered.length} hasil
        </div>
      </div>

      {/* Table */}
      <div className="bg-card-bg rounded-2xl border border-separator/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-secondary border-b border-separator/10">
                <th className="p-4 font-medium">Kode</th>
                <th className="p-4 font-medium">Jenis</th>
                <th className="p-4 font-medium">Ukuran</th>
                <th className="p-4 font-medium">Grade</th>
                <th className="p-4 font-medium">Kolam</th>
                <th className="p-4 font-medium">Lokasi</th>
                <th className="p-4 font-medium text-right">Harga Beli</th>
                <th className="p-4 font-medium text-right">Harga Jual</th>
                <th className="p-4 font-medium text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 50).map((ikan) => (
                <tr
                  key={ikan.id}
                  className="border-t border-separator/10 hover:bg-background transition-colors"
                >
                  <td className="p-4 font-mono font-medium text-foreground">{ikan.kode}</td>
                  <td className="p-4 text-foreground">{ikan.jenis}</td>
                  <td className="p-4 text-foreground">{ikan.ukuran} cm</td>
                  <td className="p-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded-md ${gradeColor(ikan.grade)}`}>
                      {gradeLabel(ikan.grade)}
                    </span>
                  </td>
                  <td className="p-4 text-foreground">{ikan.kolam}</td>
                  <td className="p-4 text-secondary">{ikan.lokasi}</td>
                  <td className="p-4 text-right text-secondary">{formatRupiah(ikan.hargaBeli)}</td>
                  <td className="p-4 text-right font-medium text-foreground">
                    {ikan.hargaJual ? formatRupiah(ikan.hargaJual) : "—"}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => setSelectedIkan(ikan)}
                        className="p-2 rounded-lg text-secondary hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                        title="Lihat detail"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                      </button>
                      <button
                        onClick={() => setEditIkan({ ...ikan })}
                        className="p-2 rounded-lg text-secondary hover:text-amber-500 hover:bg-amber-500/10 transition-colors"
                        title="Edit"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                      </button>
                      <button
                        onClick={() => setDeleteIkan(ikan)}
                        className="p-2 rounded-lg text-secondary hover:text-red-500 hover:bg-red-500/10 transition-colors"
                        title="Hapus"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length > 50 && (
          <div className="p-4 text-center text-sm text-secondary border-t border-separator/10">
            Menampilkan 50 dari {filtered.length} ikan
          </div>
        )}
      </div>

      {/* Detail modal */}
      {selectedIkan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelectedIkan(null)}>
          <div className="bg-background rounded-2xl border border-separator/10 p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-foreground">{selectedIkan.kode}</h2>
              <button onClick={() => setSelectedIkan(null)} className="p-2 text-secondary hover:text-foreground rounded-lg hover:bg-card-bg transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <div className="space-y-3">
              <DetailRow label="Jenis" value={selectedIkan.jenis} />
              <DetailRow label="Ukuran" value={`${selectedIkan.ukuran} cm`} />
              <DetailRow label="Grade" value={gradeLabel(selectedIkan.grade)} />
              <DetailRow label="Kolam" value={selectedIkan.kolam} />
              <DetailRow label="Lokasi" value={selectedIkan.lokasi} />
              <DetailRow label="Harga Beli" value={formatRupiah(selectedIkan.hargaBeli)} />
              <DetailRow label="Harga Jual" value={selectedIkan.hargaJual ? formatRupiah(selectedIkan.hargaJual) : "Belum ditentukan"} />
              <DetailRow label="Status" value={selectedIkan.status === "DI_KOLAM" ? "Di Kolam" : selectedIkan.status} />
            </div>
          </div>
        </div>
      )}

      {/* Edit modal */}
      {editIkan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setEditIkan(null)}>
          <div className="bg-background rounded-2xl border border-separator/10 p-6 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-foreground">Edit {editIkan.kode}</h2>
              <button onClick={() => setEditIkan(null)} className="p-2 text-secondary hover:text-foreground rounded-lg hover:bg-card-bg transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-secondary mb-1">Jenis</label>
                <select
                  value={editIkan.jenis}
                  onChange={(e) => setEditIkan({ ...editIkan, jenis: e.target.value })}
                  className="w-full bg-card-bg border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground"
                >
                  {jenisOptions.map((j) => <option key={j} value={j}>{j}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-secondary mb-1">Ukuran (cm)</label>
                <input
                  type="number"
                  value={editIkan.ukuran}
                  onChange={(e) => setEditIkan({ ...editIkan, ukuran: Number(e.target.value) })}
                  className="w-full bg-card-bg border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground"
                />
              </div>
              <div>
                <label className="block text-xs text-secondary mb-1">Grade</label>
                <select
                  value={editIkan.grade}
                  onChange={(e) => setEditIkan({ ...editIkan, grade: e.target.value as Ikan["grade"] })}
                  className="w-full bg-card-bg border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground"
                >
                  {gradeOptions.map((g) => <option key={g} value={g}>{gradeLabel(g)}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-secondary mb-1">Kolam Tujuan</label>
                <select
                  value={editIkan.kolamId}
                  onChange={(e) => {
                    const k = kolamData.find((k) => k.id === e.target.value);
                    if (k) setEditIkan({ ...editIkan, kolamId: k.id, kolam: k.nama, lokasi: k.lokasi });
                  }}
                  className="w-full bg-card-bg border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground"
                >
                  {kolamData.map((k) => <option key={k.id} value={k.id}>{k.nama} — {k.lokasi}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-secondary mb-1">Harga Beli</label>
                <input
                  type="number"
                  value={editIkan.hargaBeli}
                  onChange={(e) => setEditIkan({ ...editIkan, hargaBeli: Number(e.target.value) })}
                  className="w-full bg-card-bg border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground"
                />
              </div>
              <div>
                <label className="block text-xs text-secondary mb-1">Harga Jual</label>
                <input
                  type="number"
                  value={editIkan.hargaJual || ""}
                  onChange={(e) => setEditIkan({ ...editIkan, hargaJual: e.target.value ? Number(e.target.value) : null })}
                  placeholder="Kosongkan jika belum ada"
                  className="w-full bg-card-bg border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  // In real app, this would update the database
                  alert(`Data ${editIkan.kode} berhasil diupdate (demo)`);
                  setEditIkan(null);
                }}
                className="bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                Simpan
              </button>
              <button onClick={() => setEditIkan(null)} className="bg-card-bg text-secondary px-5 py-2.5 rounded-xl text-sm font-medium hover:text-foreground transition-colors border border-separator/10">
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteIkan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setDeleteIkan(null)}>
          <div className="bg-background rounded-2xl border border-separator/10 p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></svg>
              </div>
              <h2 className="text-lg font-bold text-foreground mb-2">Hapus Ikan?</h2>
              <p className="text-sm text-secondary">
                Yakin ingin menghapus <strong className="text-foreground">{deleteIkan.kode}</strong> ({deleteIkan.jenis}, {deleteIkan.ukuran}cm)?
                <br />Aksi ini tidak bisa dibatalkan.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  alert(`${deleteIkan.kode} berhasil dihapus (demo)`);
                  setDeleteIkan(null);
                }}
                className="flex-1 bg-red-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-red-600 transition-colors"
              >
                Ya, Hapus
              </button>
              <button onClick={() => setDeleteIkan(null)} className="flex-1 bg-card-bg text-secondary px-5 py-2.5 rounded-xl text-sm font-medium hover:text-foreground transition-colors border border-separator/10">
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </InventoryLayout>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-separator/10">
      <span className="text-sm text-secondary">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}
