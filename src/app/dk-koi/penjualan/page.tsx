"use client";

import { useState, useRef } from "react";
import InventoryLayout from "../inventory-layout";
import { penjualanData, ikanData, formatRupiah } from "../data";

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

function generateInvoiceHTML(p: typeof penjualanData[0], buktiUrl?: string) {
  const ikanRows = p.ikan
    .map(
      (ik, i) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;">${i + 1}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;">${ik.kode}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;">${ik.jenis}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:center;">${ik.ukuran} cm</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:right;">${formatRupiah(ik.harga)}</td>
        </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Invoice ${p.id}</title>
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
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    thead th { padding: 10px 12px; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #666; border-bottom: 2px solid #e5e7eb; }
    thead th:last-child { text-align: right; }
    .total-row { display: flex; justify-content: flex-end; padding: 16px 0; border-top: 2px solid #1a1a1a; }
    .total-row .label { font-size: 14px; color: #666; margin-right: 24px; padding-top: 4px; }
    .total-row .value { font-size: 24px; font-weight: 800; color: #059669; }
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
      <h2>INVOICE</h2>
      <p>#${p.id.toUpperCase()}</p>
    </div>
  </div>

  <div class="info-grid">
    <div class="info-block">
      <h3>Pembeli</h3>
      <p><strong>${p.pembeli}</strong></p>
      <p>Channel: ${p.channel}</p>
    </div>
    <div class="info-block" style="text-align:right;">
      <h3>Tanggal</h3>
      <p>${p.tanggal}</p>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Kode</th>
        <th>Jenis</th>
        <th style="text-align:center;">Ukuran</th>
        <th style="text-align:right;">Harga</th>
      </tr>
    </thead>
    <tbody>
      ${ikanRows}
    </tbody>
  </table>

  <div class="total-row">
    <span class="label">Total</span>
    <span class="value">${formatRupiah(p.total)}</span>
  </div>

  ${buktiUrl ? `<div class="bukti"><h3>Bukti Transfer</h3><img src="${buktiUrl}" alt="Bukti Transfer" /></div>` : ""}

  <div class="footer">DK Koi &mdash; Sistem Inventori</div>
</body>
</html>`;
}

function printInvoice(p: typeof penjualanData[0], buktiUrl?: string) {
  const html = generateInvoiceHTML(p, buktiUrl);
  const win = window.open("", "_blank");
  if (win) {
    win.document.write(html);
    win.document.close();
    win.onload = () => win.print();
  }
}

function shareWhatsApp(p: typeof penjualanData[0], phone?: string) {
  const ikanList = p.ikan.map((ik) => `  - ${ik.kode} (${ik.jenis}, ${ik.ukuran}cm): ${formatRupiah(ik.harga)}`).join("\n");
  const text = `*INVOICE DK KOI*\n#${p.id.toUpperCase()}\n\nPembeli: ${p.pembeli}\nTanggal: ${p.tanggal}\nChannel: ${p.channel}\n\n*Detail Ikan:*\n${ikanList}\n\n*Total: ${formatRupiah(p.total)}*\n\n---\nDK Koi — Sistem Inventori`;
  const encoded = encodeURIComponent(text);
  const waUrl = phone
    ? `https://wa.me/${phone.replace(/^0/, "62").replace(/[^0-9]/g, "")}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
  window.open(waUrl, "_blank");
}

// ============ ACTION MENU ============

function ActionMenu({ penjualan, onUpload, onCamera, onPrint, onWhatsApp, buktiUrl, onPreview }: {
  penjualan: typeof penjualanData[0];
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
      {buktiUrl && (
        <button onClick={onPreview} className="relative group flex-shrink-0">
          <img src={buktiUrl} alt="Bukti" className="w-8 h-8 object-cover rounded-lg border border-separator/10" />
          <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
            <IconEye />
          </div>
        </button>
      )}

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

// ============ PAGE ============

export default function PenjualanPage() {
  const [showForm, setShowForm] = useState(false);
  const [buktiFiles, setBuktiFiles] = useState<Record<string, string>>({});
  const [formBukti, setFormBukti] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedIkanIds, setSelectedIkanIds] = useState<string[]>([]);
  const [ikanSearch, setIkanSearch] = useState("");
  const [showIkanDropdown, setShowIkanDropdown] = useState(false);
  const formFileRef = useRef<HTMLInputElement>(null);
  const formCameraRef = useRef<HTMLInputElement>(null);

  const availableIkan = ikanData.filter((i) => i.status === "DI_KOLAM");
  const filteredIkan = availableIkan.filter(
    (i) =>
      !selectedIkanIds.includes(i.id) &&
      (ikanSearch === "" ||
        i.kode.toLowerCase().includes(ikanSearch.toLowerCase()) ||
        i.jenis.toLowerCase().includes(ikanSearch.toLowerCase()))
  );
  const selectedIkanList = selectedIkanIds.map((id) => ikanData.find((i) => i.id === id)!).filter(Boolean);

  const totalPenjualan = penjualanData.reduce((sum, p) => sum + p.total, 0);
  const totalIkanTerjual = penjualanData.reduce((sum, p) => sum + p.ikan.length, 0);

  const channelCount = penjualanData.reduce((acc, p) => {
    acc[p.channel] = (acc[p.channel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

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
          <h1 className="text-2xl font-bold text-foreground">Penjualan</h1>
          <p className="text-secondary text-sm mt-1">Transaksi penjualan ikan</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors"
        >
          + Penjualan Baru
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-5">
          <div className="text-xs text-secondary mb-1">Total Penjualan</div>
          <div className="text-2xl font-bold text-emerald-500">{formatRupiah(totalPenjualan)}</div>
        </div>
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-5">
          <div className="text-xs text-secondary mb-1">Ikan Terjual</div>
          <div className="text-2xl font-bold text-foreground">{totalIkanTerjual} ekor</div>
        </div>
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-5">
          <div className="text-xs text-secondary mb-1">Channel Aktif</div>
          <div className="flex flex-wrap gap-1 mt-2">
            {Object.entries(channelCount).map(([ch, count]) => (
              <span key={ch} className="text-[10px] px-2 py-1 rounded-md bg-blue-500/10 text-blue-500">
                {ch} ({count})
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-card-bg rounded-2xl border border-separator/10 p-6 mb-8">
          <h2 className="font-semibold text-foreground mb-4">Penjualan Baru</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-secondary mb-1">Channel</label>
              <select className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground">
                <option>Tokopedia</option>
                <option>Shopee</option>
                <option>Instagram</option>
                <option>Facebook</option>
                <option>TikTok</option>
                <option>WhatsApp</option>
                <option>Langsung</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-secondary mb-1">Tanggal</label>
              <input type="date" className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground" />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-1">Nama Pembeli</label>
              <input type="text" placeholder="Nama pembeli" className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary" />
            </div>
            <div>
              <label className="block text-xs text-secondary mb-1">No. Telepon</label>
              <input type="text" placeholder="08xxx" className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-secondary mb-1">Pilih Ikan</label>

              {/* Selected ikan chips */}
              {selectedIkanList.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {selectedIkanList.map((ikan) => (
                    <div key={ikan.id} className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-500 text-xs font-medium px-3 py-1.5 rounded-lg">
                      <span>{ikan.kode} — {ikan.jenis} ({ikan.ukuran}cm)</span>
                      <button onClick={() => setSelectedIkanIds((prev) => prev.filter((id) => id !== ikan.id))} className="hover:text-red-400 transition-colors">&times;</button>
                    </div>
                  ))}
                </div>
              )}

              {/* Search + Dropdown */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari kode atau jenis ikan..."
                  value={ikanSearch}
                  onChange={(e) => { setIkanSearch(e.target.value); setShowIkanDropdown(true); }}
                  onFocus={() => setShowIkanDropdown(true)}
                  className="w-full bg-background border border-separator/10 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-secondary"
                />
                {showIkanDropdown && (
                  <div className="absolute z-20 left-0 right-0 top-full mt-1 bg-background border border-separator/10 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                    {filteredIkan.length === 0 ? (
                      <div className="px-4 py-3 text-xs text-secondary">Tidak ada ikan ditemukan</div>
                    ) : (
                      filteredIkan.slice(0, 20).map((ikan) => (
                        <button
                          key={ikan.id}
                          onClick={() => {
                            setSelectedIkanIds((prev) => [...prev, ikan.id]);
                            setIkanSearch("");
                            setShowIkanDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-card-bg transition-colors flex items-center justify-between gap-3 text-sm"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-medium text-foreground">{ikan.kode}</span>
                            <span className="text-foreground">{ikan.jenis}</span>
                            <span className="text-xs text-secondary">{ikan.ukuran}cm</span>
                          </div>
                          <span className="text-xs text-secondary">{ikan.kolam} · {ikan.lokasi}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              {showIkanDropdown && <div className="fixed inset-0 z-10" onClick={() => setShowIkanDropdown(false)} />}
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
            <button className="bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors">
              Simpan
            </button>
            <button onClick={() => { setShowForm(false); setFormBukti(null); setSelectedIkanIds([]); setIkanSearch(""); }} className="bg-background text-secondary px-5 py-2.5 rounded-xl text-sm font-medium hover:text-foreground transition-colors border border-separator/10">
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
                <th className="p-4 font-medium">Pembeli</th>
                <th className="p-4 font-medium">Channel</th>
                <th className="p-4 font-medium">Ikan</th>
                <th className="p-4 font-medium text-right">Total</th>
                <th className="p-4 font-medium text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {penjualanData.map((p) => (
                <tr key={p.id} className="border-t border-separator/10 hover:bg-background transition-colors">
                  <td className="p-4 text-foreground whitespace-nowrap">{p.tanggal}</td>
                  <td className="p-4 text-foreground font-medium">{p.pembeli}</td>
                  <td className="p-4">
                    <span className="text-xs px-2 py-1 rounded-md bg-blue-500/10 text-blue-500">{p.channel}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {p.ikan.map((ik) => (
                        <span key={ik.kode} className="text-xs bg-background px-2 py-1 rounded-md text-foreground">
                          {ik.kode} · {ik.jenis} · {ik.ukuran}cm
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-right font-bold text-emerald-500 whitespace-nowrap">{formatRupiah(p.total)}</td>
                  <td className="p-4">
                    <input type="file" accept="image/*" id={`bukti-${p.id}`} onChange={(e) => handleRowBukti(p.id, e)} className="hidden" />
                    <input type="file" accept="image/*" capture="environment" id={`cam-${p.id}`} onChange={(e) => handleRowBukti(p.id, e)} className="hidden" />
                    <ActionMenu
                      penjualan={p}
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
    </InventoryLayout>
  );
}
