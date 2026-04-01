"use client";

import { useState, useRef } from "react";
import InventoryLayout from "../inventory-layout";
import { pembelianData, kolamData, formatRupiah, gradeLabel } from "../data";
import type { Pembelian, Ikan } from "../data";

// ============ ICONS ============

function IconPrinter() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" /><rect x="6" y="14" width="12" height="8" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconUpload() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

function IconImage() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

function IconX() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconEye() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle cx="12" cy="13" r="4" />
    </svg>
  );
}

// ============ INVOICE PDF GENERATOR ============

function generateInvoiceHTML(p: typeof pembelianData[0], buktiUrl?: string) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Bukti Pembelian ${p.id}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1a1a1a; padding: 40px; max-width: 800px; margin: 0 auto; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 2px solid #2563eb; }
    .logo { font-size: 28px; font-weight: 800; }
    .logo span { color: #2563eb; }
    .invoice-label { text-align: right; }
    .invoice-label h2 { font-size: 24px; color: #2563eb; margin-bottom: 4px; }
    .invoice-label p { font-size: 13px; color: #666; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px; }
    .info-block h3 { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999; margin-bottom: 8px; }
    .info-block p { font-size: 14px; margin-bottom: 4px; }
    .detail-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    .detail-table th { padding: 10px 12px; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #666; border-bottom: 2px solid #e5e7eb; }
    .detail-table th:last-child { text-align: right; }
    .detail-table td { padding: 10px 12px; border-bottom: 1px solid #eee; }
    .detail-table td:last-child { text-align: right; }
    .bukti { margin-top: 24px; padding-top: 24px; border-top: 1px solid #e5e7eb; }
    .bukti h3 { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #999; margin-bottom: 12px; }
    .bukti img { max-width: 300px; border-radius: 8px; border: 1px solid #e5e7eb; }
    .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #e5e7eb; text-align: center; font-size: 12px; color: #999; }
    @media print { body { padding: 20px; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">DK <span>KOI</span></div>
    <div class="invoice-label">
      <h2>PEMBELIAN</h2>
      <p>#${p.id.toUpperCase()}</p>
    </div>
  </div>

  <div class="info-grid">
    <div class="info-block">
      <h3>Supplier</h3>
      <p><strong>${p.supplier || "Panen Sendiri"}</strong></p>
      <p>Asal: ${p.asal === "SUPPLIER" ? "Supplier (Borong)" : "Panen Sendiri"}</p>
    </div>
    <div class="info-block" style="text-align:right;">
      <h3>Tanggal</h3>
      <p>${p.tanggal}</p>
    </div>
  </div>

  <table class="detail-table">
    <thead>
      <tr>
        <th>Keterangan</th>
        <th>Nilai</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Total Ekor</td><td>${p.totalEkor} ekor</td></tr>
      <tr><td>Subtotal (Borong)</td><td>${formatRupiah(p.subtotal)}</td></tr>
      <tr><td>Harga per Ekor</td><td>${p.subtotal > 0 ? formatRupiah(Math.round(p.subtotal / p.totalEkor)) : "—"}</td></tr>
      <tr><td>Status Sortir</td><td>${p.sudahSortir ? "Sudah Sortir" : "Belum Sortir"}</td></tr>
    </tbody>
  </table>

  ${buktiUrl ? `<div class="bukti"><h3>Bukti Transfer</h3><img src="${buktiUrl}" alt="Bukti Transfer" /></div>` : ""}

  <div class="footer">DK Koi &mdash; Sistem Inventori</div>
</body>
</html>`;
}

function printInvoice(p: typeof pembelianData[0], buktiUrl?: string) {
  const html = generateInvoiceHTML(p, buktiUrl);
  const win = window.open("", "_blank");
  if (win) {
    win.document.write(html);
    win.document.close();
    win.onload = () => win.print();
  }
}

function shareWhatsApp(p: typeof pembelianData[0]) {
  const text = `*BUKTI PEMBELIAN DK KOI*\n#${p.id.toUpperCase()}\n\nSupplier: ${p.supplier || "Panen Sendiri"}\nTanggal: ${p.tanggal}\nAsal: ${p.asal === "SUPPLIER" ? "Supplier (Borong)" : "Panen Sendiri"}\n\nTotal Ekor: ${p.totalEkor}\nSubtotal: ${formatRupiah(p.subtotal)}\nHarga/Ekor: ${p.subtotal > 0 ? formatRupiah(Math.round(p.subtotal / p.totalEkor)) : "—"}\nStatus: ${p.sudahSortir ? "Sudah Sortir" : "Belum Sortir"}\n\n---\nDK Koi — Sistem Inventori`;
  const encoded = encodeURIComponent(text);
  window.open(`https://wa.me/?text=${encoded}`, "_blank");
}

// ============ BUKTI PREVIEW MODAL ============

function BuktiModal({ url, onClose }: { url: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="relative max-w-lg w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-3 -right-3 bg-card-bg border border-separator/10 rounded-full p-2 text-secondary hover:text-foreground z-10">
          <IconX />
        </button>
        <img src={url} alt="Bukti Transfer" className="w-full rounded-2xl border border-separator/10" />
      </div>
    </div>
  );
}

// ============ ACTION MENU ============

function ActionMenu({ pembelian, onSortir, onUpload, onCamera, onPrint, onWhatsApp, buktiUrl, onPreview }: {
  pembelian: Pembelian;
  onSortir: () => void;
  onUpload: () => void;
  onCamera: () => void;
  onPrint: () => void;
  onWhatsApp: () => void;
  buktiUrl?: string;
  onPreview: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-center gap-2">
      {/* Sortir button - prominent for belum sortir */}
      {!pembelian.sudahSortir && (
        <button
          onClick={onSortir}
          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500 text-white hover:bg-amber-600 transition-colors"
        >
          Sortir
        </button>
      )}

      {/* Bukti thumbnail */}
      {buktiUrl && (
        <button onClick={onPreview} className="relative group flex-shrink-0">
          <img src={buktiUrl} alt="Bukti" className="w-8 h-8 object-cover rounded-lg border border-separator/10" />
          <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
            <IconEye />
          </div>
        </button>
      )}

      {/* More menu */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg text-secondary hover:text-foreground hover:bg-card-bg transition-colors"
          title="Lainnya"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" /></svg>
        </button>

        {open && (
          <>
            <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
            <div className="absolute right-0 top-full mt-1 z-30 bg-background border border-separator/10 rounded-xl shadow-lg py-1 w-48">
              {!buktiUrl && (
                <>
                  <button onClick={() => { onUpload(); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-card-bg transition-colors flex items-center gap-3">
                    <IconImage />
                    Upload Bukti
                  </button>
                  <button onClick={() => { onCamera(); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-card-bg transition-colors flex items-center gap-3">
                    <IconCamera />
                    Foto Bukti
                  </button>
                  <div className="border-t border-separator/10 my-1" />
                </>
              )}
              <button onClick={() => { onPrint(); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-card-bg transition-colors flex items-center gap-3">
                <IconPrinter />
                Print / PDF
              </button>
              <button onClick={() => { onWhatsApp(); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-card-bg transition-colors flex items-center gap-3">
                <IconWhatsApp />
                Kirim WhatsApp
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ============ SORTIR TYPES ============

type SortirItem = {
  id: number;
  jenis: string;
  ukuran: number;
  grade: Ikan["grade"];
  kolamId: string;
};

const jenisOptions = ["Kohaku", "Sanke", "Showa", "Tancho", "Asagi", "Shusui", "Karasi", "Cagoi", "Benigoi", "Ogon", "Bekko", "Utsuri"];
const gradeOptions: Ikan["grade"][] = ["SHOW_QUALITY", "GRADE_A", "GRADE_B", "BELUM_SORTIR"];

function suggestKolam(grade: Ikan["grade"]): string {
  switch (grade) {
    case "SHOW_QUALITY": return "k5"; // Kolam 5 - Kontes
    case "GRADE_A": return "k2"; // Kolam 2 - Jumbo
    case "GRADE_B": return "k6"; // Kolam 6 - Small
    default: return "k6";
  }
}

// ============ PAGE ============

export default function PembelianPage() {
  const [showForm, setShowForm] = useState(false);
  const [buktiFiles, setBuktiFiles] = useState<Record<string, string>>({});
  const [formBukti, setFormBukti] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sortirPembelian, setSortirPembelian] = useState<Pembelian | null>(null);
  const [sortirItems, setSortirItems] = useState<SortirItem[]>([]);
  const formFileRef = useRef<HTMLInputElement>(null);
  const formCameraRef = useRef<HTMLInputElement>(null);

  function openSortir(p: Pembelian) {
    setSortirPembelian(p);
    const items: SortirItem[] = Array.from({ length: p.totalEkor }, (_, i) => ({
      id: i + 1,
      jenis: jenisOptions[0],
      ukuran: 20,
      grade: "BELUM_SORTIR" as Ikan["grade"],
      kolamId: "k6",
    }));
    setSortirItems(items);
  }

  function updateSortirItem(idx: number, field: keyof SortirItem, value: string | number) {
    setSortirItems((prev) => {
      const updated = [...prev];
      const item = { ...updated[idx], [field]: value };
      // Auto-suggest kolam when grade changes
      if (field === "grade") {
        item.kolamId = suggestKolam(value as Ikan["grade"]);
      }
      updated[idx] = item;
      return updated;
    });
  }

  const totalEkor = pembelianData.reduce((sum, p) => sum + p.totalEkor, 0);
  const totalNilai = pembelianData.reduce((sum, p) => sum + p.subtotal, 0);
  const belumSortir = pembelianData.filter((p) => !p.sudahSortir).length;

  function handleFormBukti(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFormBukti(url);
    }
  }

  function handleRowBukti(id: string, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBuktiFiles((prev) => ({ ...prev, [id]: url }));
    }
  }

  return (
    <InventoryLayout>
      {previewUrl && <BuktiModal url={previewUrl} onClose={() => setPreviewUrl(null)} />}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Pembelian</h1>
          <p className="text-secondary text-sm mt-1">Transaksi borong & panen</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-600 transition-colors"
        >
          + Pembelian Baru
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-5">
          <div className="text-xs text-secondary mb-1">Total Ekor</div>
          <div className="text-2xl font-bold text-foreground">{totalEkor}</div>
        </div>
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-5">
          <div className="text-xs text-secondary mb-1">Total Nilai</div>
          <div className="text-2xl font-bold text-foreground">{formatRupiah(totalNilai)}</div>
        </div>
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-5">
          <div className="text-xs text-secondary mb-1">Belum Sortir</div>
          <div className="text-2xl font-bold text-amber-500">{belumSortir}</div>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-6 mb-8">
          <h2 className="font-semibold text-foreground mb-4">Pembelian Baru</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-secondary mb-1">Asal</label>
              <select className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground">
                <option value="SUPPLIER">Supplier (Borong)</option>
                <option value="PANEN_SENDIRI">Panen Sendiri</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-secondary mb-1">Tanggal</label>
              <input type="date" className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground" />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-1">Nama Supplier</label>
              <input type="text" placeholder="Nama petani / pemasok" className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary" />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-1">Lokasi Supplier</label>
              <input type="text" placeholder="Kota / daerah" className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary" />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-1">Total Ekor</label>
              <input type="number" placeholder="25" className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary" />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-1">Subtotal (Harga Borong)</label>
              <input type="number" placeholder="25000000" className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-secondary mb-1">Catatan</label>
              <textarea rows={2} placeholder="Catatan tambahan..." className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary resize-none" />
            </div>

            {/* Upload Bukti Transfer */}
            <div className="sm:col-span-2">
              <label className="block text-xs text-secondary mb-1">Bukti Transfer</label>
              <input
                ref={formFileRef}
                type="file"
                accept="image/*"
                onChange={handleFormBukti}
                className="hidden"
              />
              <input
                ref={formCameraRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFormBukti}
                className="hidden"
              />
              {formBukti ? (
                <div className="flex items-center gap-3">
                  <div className="relative group">
                    <img src={formBukti} alt="Bukti" className="w-20 h-20 object-cover rounded-xl border border-separator/10" />
                    <button
                      onClick={() => setPreviewUrl(formBukti)}
                      className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                    >
                      <IconEye />
                    </button>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => formFileRef.current?.click()}
                      className="text-xs text-blue-500 hover:text-blue-600"
                    >
                      Ganti foto
                    </button>
                    <button
                      onClick={() => setFormBukti(null)}
                      className="text-xs text-red-400 hover:text-red-500"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => formFileRef.current?.click()}
                    className="bg-background border-2 border-dashed border-separator/20 rounded-xl px-4 py-6 text-sm text-secondary hover:border-blue-500/40 hover:text-blue-500 transition-colors flex flex-col items-center justify-center gap-2"
                  >
                    <IconUpload />
                    <span>Upload File</span>
                    <span className="text-[10px] text-secondary/60">JPG, PNG dari galeri</span>
                  </button>
                  <button
                    onClick={() => formCameraRef.current?.click()}
                    className="bg-background border-2 border-dashed border-separator/20 rounded-xl px-4 py-6 text-sm text-secondary hover:border-emerald-500/40 hover:text-emerald-500 transition-colors flex flex-col items-center justify-center gap-2"
                  >
                    <IconCamera />
                    <span>Ambil Foto</span>
                    <span className="text-[10px] text-secondary/60">Langsung dari kamera</span>
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button className="bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-600 transition-colors">
              Simpan
            </button>
            <button onClick={() => { setShowForm(false); setFormBukti(null); }} className="bg-background text-secondary px-5 py-2.5 rounded-xl text-sm font-medium hover:text-foreground transition-colors border border-separator/10">
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-card-bg rounded-2xl border border-separator/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-secondary border-b border-separator/10">
                <th className="p-4 font-medium">Tanggal</th>
                <th className="p-4 font-medium">Asal</th>
                <th className="p-4 font-medium">Supplier</th>
                <th className="p-4 font-medium text-right">Jumlah</th>
                <th className="p-4 font-medium text-right">Subtotal</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pembelianData.map((p) => (
                <tr key={p.id} className="border-t border-separator/10 hover:bg-background transition-colors">
                  <td className="p-4 text-foreground whitespace-nowrap">{p.tanggal}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-md ${p.asal === "SUPPLIER" ? "bg-blue-500/10 text-blue-500" : "bg-emerald-500/10 text-emerald-500"}`}>
                      {p.asal === "SUPPLIER" ? "Supplier" : "Panen"}
                    </span>
                  </td>
                  <td className="p-4 text-foreground">{p.supplier || "—"}</td>
                  <td className="p-4 text-right text-foreground font-medium whitespace-nowrap">{p.totalEkor} ekor</td>
                  <td className="p-4 text-right text-foreground whitespace-nowrap">{formatRupiah(p.subtotal)}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-md ${p.sudahSortir ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}>
                      {p.sudahSortir ? "Sudah sortir" : "Belum sortir"}
                    </span>
                  </td>
                  <td className="p-4">
                    <input type="file" accept="image/*" id={`bukti-${p.id}`} onChange={(e) => handleRowBukti(p.id, e)} className="hidden" />
                    <input type="file" accept="image/*" capture="environment" id={`cam-${p.id}`} onChange={(e) => handleRowBukti(p.id, e)} className="hidden" />
                    <ActionMenu
                      pembelian={p}
                      onSortir={() => openSortir(p)}
                      onUpload={() => document.getElementById(`bukti-${p.id}`)?.click()}
                      onCamera={() => document.getElementById(`cam-${p.id}`)?.click()}
                      onPrint={() => printInvoice(p, buktiFiles[p.id])}
                      onWhatsApp={() => shareWhatsApp(p)}
                      buktiUrl={buktiFiles[p.id]}
                      onPreview={() => setPreviewUrl(buktiFiles[p.id])}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Sortir Modal */}
      {sortirPembelian && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSortirPembelian(null)}>
          <div className="bg-background rounded-2xl border border-separator/10 max-w-5xl w-full max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-separator/10">
              <div>
                <h2 className="text-xl font-bold text-foreground">Proses Sortir</h2>
                <p className="text-sm text-secondary mt-1">
                  {sortirPembelian.supplier || "Panen Sendiri"} · {sortirPembelian.tanggal} · {sortirPembelian.totalEkor} ekor
                </p>
              </div>
              <button onClick={() => setSortirPembelian(null)} className="p-2 text-secondary hover:text-foreground rounded-lg hover:bg-card-bg transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>

            {/* Grade summary */}
            <div className="grid grid-cols-4 gap-3 p-6 border-b border-separator/10 bg-card-bg/30">
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{sortirItems.length}</div>
                <div className="text-[10px] text-secondary">Total</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-amber-500">{sortirItems.filter((i) => i.grade === "SHOW_QUALITY").length}</div>
                <div className="text-[10px] text-secondary">Show Quality</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-500">{sortirItems.filter((i) => i.grade === "GRADE_A").length}</div>
                <div className="text-[10px] text-secondary">Grade A</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-emerald-500">{sortirItems.filter((i) => i.grade === "GRADE_B").length}</div>
                <div className="text-[10px] text-secondary">Grade B</div>
              </div>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-background z-10">
                  <tr className="text-left text-secondary border-b border-separator/10">
                    <th className="px-4 py-3 font-medium w-12">#</th>
                    <th className="px-4 py-3 font-medium">Jenis</th>
                    <th className="px-4 py-3 font-medium w-24">Ukuran</th>
                    <th className="px-4 py-3 font-medium">Grade</th>
                    <th className="px-4 py-3 font-medium">Kolam Tujuan</th>
                  </tr>
                </thead>
                <tbody>
                  {sortirItems.map((item, idx) => (
                    <tr key={item.id} className="border-t border-separator/10 hover:bg-card-bg/30 transition-colors">
                      <td className="px-4 py-2 text-secondary font-mono text-xs">{idx + 1}</td>
                      <td className="px-4 py-2">
                        <select
                          value={item.jenis}
                          onChange={(e) => updateSortirItem(idx, "jenis", e.target.value)}
                          className="w-full bg-card-bg border border-separator/10 rounded-lg px-3 py-1.5 text-sm text-foreground"
                        >
                          {jenisOptions.map((j) => <option key={j} value={j}>{j}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            value={item.ukuran}
                            onChange={(e) => updateSortirItem(idx, "ukuran", Number(e.target.value))}
                            className="w-full bg-card-bg border border-separator/10 rounded-lg px-3 py-1.5 text-sm text-foreground"
                          />
                          <span className="text-xs text-secondary flex-shrink-0">cm</span>
                        </div>
                      </td>
                      <td className="px-4 py-2">
                        <select
                          value={item.grade}
                          onChange={(e) => updateSortirItem(idx, "grade", e.target.value)}
                          className={`w-full border border-separator/10 rounded-lg px-3 py-1.5 text-sm font-medium ${
                            item.grade === "SHOW_QUALITY" ? "bg-amber-500/10 text-amber-500" :
                            item.grade === "GRADE_A" ? "bg-blue-500/10 text-blue-500" :
                            item.grade === "GRADE_B" ? "bg-emerald-500/10 text-emerald-500" :
                            "bg-card-bg text-secondary"
                          }`}
                        >
                          {gradeOptions.map((g) => <option key={g} value={g}>{gradeLabel(g)}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-2">
                        <select
                          value={item.kolamId}
                          onChange={(e) => updateSortirItem(idx, "kolamId", e.target.value)}
                          className="w-full bg-card-bg border border-separator/10 rounded-lg px-3 py-1.5 text-sm text-foreground"
                        >
                          {kolamData.map((k) => (
                            <option key={k.id} value={k.id}>
                              {k.nama} — {k.lokasi} ({k.kategori})
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-separator/10 bg-card-bg/30">
              <div className="text-sm text-secondary">
                {sortirItems.filter((i) => i.grade !== "BELUM_SORTIR").length} / {sortirItems.length} ikan sudah di-grade
              </div>
              <div className="flex gap-3">
                <button onClick={() => setSortirPembelian(null)} className="bg-card-bg text-secondary px-5 py-2.5 rounded-xl text-sm font-medium hover:text-foreground transition-colors border border-separator/10">
                  Batal
                </button>
                <button
                  onClick={() => {
                    const belumGrade = sortirItems.filter((i) => i.grade === "BELUM_SORTIR").length;
                    if (belumGrade > 0) {
                      alert(`Masih ada ${belumGrade} ikan yang belum di-grade`);
                      return;
                    }
                    // Group by kolam for summary
                    const summary = sortirItems.reduce((acc, item) => {
                      const kolam = kolamData.find((k) => k.id === item.kolamId);
                      const key = kolam ? `${kolam.nama} (${kolam.lokasi})` : item.kolamId;
                      acc[key] = (acc[key] || 0) + 1;
                      return acc;
                    }, {} as Record<string, number>);
                    const summaryText = Object.entries(summary).map(([k, v]) => `${k}: ${v} ekor`).join("\n");
                    alert(`Sortir berhasil! (demo)\n\nDistribusi ke kolam:\n${summaryText}`);
                    setSortirPembelian(null);
                  }}
                  className="bg-amber-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-amber-600 transition-colors"
                >
                  Simpan Sortir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </InventoryLayout>
  );
}
