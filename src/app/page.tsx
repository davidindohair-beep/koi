"use client";

import { useState } from "react";

// ============ DATA ============

const stockItems = [
  { id: 1, name: "Shampoo Premium 500ml", category: "Perawatan", stock: 145, min: 20, price: 85000, status: "available" as const },
  { id: 2, name: "Hair Tonic Herbal", category: "Treatment", stock: 8, min: 15, price: 120000, status: "low" as const },
  { id: 3, name: "Conditioner Argan Oil", category: "Perawatan", stock: 67, min: 10, price: 95000, status: "available" as const },
  { id: 4, name: "Hair Color Cream #42", category: "Pewarnaan", stock: 3, min: 10, price: 75000, status: "critical" as const },
  { id: 5, name: "Vitamin Rambut Serum", category: "Treatment", stock: 89, min: 15, price: 150000, status: "available" as const },
  { id: 6, name: "Hair Mask Keratin", category: "Treatment", stock: 5, min: 10, price: 130000, status: "critical" as const },
  { id: 7, name: "Gel Rambut Strong Hold", category: "Styling", stock: 42, min: 10, price: 45000, status: "available" as const },
  { id: 8, name: "Hair Spray Volume", category: "Styling", stock: 12, min: 15, price: 68000, status: "low" as const },
  { id: 9, name: "Creambath Avocado", category: "Treatment", stock: 31, min: 10, price: 55000, status: "available" as const },
  { id: 10, name: "Bleaching Powder 500g", category: "Pewarnaan", stock: 7, min: 10, price: 95000, status: "low" as const },
];

// ============ SHARED COMPONENTS ============

function StatusBar({ dark }: { dark: boolean }) {
  const color = dark ? "white" : "black";
  return (
    <div className="flex items-center justify-between px-8 pt-4 pb-2 h-[59px]">
      <span className="text-[16px] font-semibold" style={{ color }}>9:41</span>
      <div className="w-[125px] h-[37px] bg-black rounded-full" />
      <div className="flex items-center gap-1.5" style={{ color }}>
        <svg width="18" height="12" viewBox="0 0 18 12" fill={color}>
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5" width="3" height="7" rx="1" />
          <rect x="10" y="2" width="3" height="10" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill={color}>
          <path d="M8.5 12a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
          <path d="M4.5 8.5a5.5 5.5 0 018 0" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M1.5 5.5a9.5 9.5 0 0114 0" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke={color} strokeOpacity="0.35" />
          <rect x="25" y="4" width="1.5" height="4.5" rx="0.75" fill={color} fillOpacity="0.4" />
          <rect x="2" y="2" width="20" height="9" rx="2" fill={color} />
        </svg>
      </div>
    </div>
  );
}

function TabBar({ dark, activeTab, onTabChange }: { dark: boolean; activeTab: string; onTabChange: (tab: string) => void }) {
  const bgColor = dark ? "rgb(22,22,22)" : "rgb(249,249,249)";
  const activeColor = dark ? "rgb(10,132,255)" : "rgb(0,122,255)";
  const inactiveColor = dark ? "rgb(235,235,245)" : "rgb(60,60,67)";
  const indicatorColor = dark ? "white" : "black";

  const tabs = [
    { id: "home", label: "Beranda", icon: "M3 10.5L9 4.5L15 10.5M4.5 9V16.5H7.5V12H10.5V16.5H13.5V9" },
    { id: "products", label: "Produk", icon: "M3 3H15V15H3ZM6 7H12M6 10H12" },
    { id: "stock", label: "Stok", icon: "M2 4L9 1L16 4V13L9 16L2 13ZM9 1V16M2 4L16 4" },
    { id: "reports", label: "Laporan", icon: "M3 15V6M7.5 15V3M12 15V8M16.5 15V5" },
    { id: "search", label: "Cari", icon: "M11 18a7 7 0 100-14 7 7 0 000 14zM16.5 16.5L21 21" },
  ];

  return (
    <div className="border-t mt-auto" style={{ backgroundColor: bgColor, borderColor: dark ? "rgba(84,84,88,0.65)" : "rgba(60,60,67,0.29)" }}>
      <div className="flex justify-around pt-2 pb-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const c = isActive ? activeColor : inactiveColor;
          return (
            <button key={tab.id} onClick={() => onTabChange(tab.id)} className="flex flex-col items-center gap-0.5 w-[75px] bg-transparent border-none cursor-pointer">
              <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={tab.icon} />
              </svg>
              <span className="text-[10px] font-medium" style={{ color: c }}>{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div className="flex justify-center pb-2 pt-1">
        <div className="w-[134px] h-[5px] rounded-full" style={{ backgroundColor: indicatorColor }} />
      </div>
    </div>
  );
}

function StarRating({ filled, total, color }: { filled: number; total: number; color: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: total }).map((_, i) => (
        <svg key={i} width="12" height="11" viewBox="0 0 12 11" fill={i < filled ? color : "none"} stroke={i >= filled ? color : "none"} strokeWidth="0.5">
          <path d="M6 0l1.76 3.57 3.94.57-2.85 2.78.67 3.93L6 8.88 2.48 10.85l.67-3.93L.3 4.14l3.94-.57z" />
        </svg>
      ))}
    </div>
  );
}

// ============ TAB: HOME (App Store) ============

function HomeTab({ dark }: { dark: boolean }) {
  const textColor = dark ? "white" : "black";
  const secondaryColor = dark ? "rgb(235,235,245)" : "rgb(60,60,67)";
  const separatorColor = dark ? "rgb(84,84,88)" : "rgba(60,60,67,0.29)";
  const accent = dark ? "rgb(10,132,255)" : "rgb(0,122,255)";

  return (
    <div className="flex-1 overflow-y-auto">
      {/* App Metadata */}
      <div className="flex items-center gap-4 px-5 py-4">
        <div className="w-[118px] h-[118px] rounded-[26px] bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shrink-0">
          <span className="text-white text-4xl font-bold">IH</span>
        </div>
        <div className="flex-1">
          <h1 className="text-[22px] font-bold" style={{ color: textColor }}>Indohair Nusantara</h1>
          <p className="text-[15px]" style={{ color: secondaryColor }}>Inventori & Salon Manager</p>
          <div className="flex items-center gap-3 mt-3">
            <button className="px-5 py-1 rounded-full text-[15px] font-semibold text-white border-none cursor-pointer" style={{ backgroundColor: accent }}>OPEN</button>
            <svg width="18" height="23" viewBox="0 0 18 23" fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 1v14M4 6l5-5 5 5M1 15v5a2 2 0 002 2h12a2 2 0 002-2v-5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Ratings */}
      <div className="flex items-center justify-between px-5 py-3" style={{ borderTop: `0.5px solid ${separatorColor}`, borderBottom: `0.5px solid ${separatorColor}` }}>
        <div className="flex flex-col items-center flex-1">
          <span className="text-[11px] font-semibold tracking-wide" style={{ color: secondaryColor }}>1.2K RATINGS</span>
          <span className="text-[22px] font-bold" style={{ color: secondaryColor }}>4.0</span>
          <StarRating filled={4} total={5} color={secondaryColor} />
        </div>
        <div className="w-px h-10" style={{ backgroundColor: separatorColor }} />
        <div className="flex flex-col items-center flex-1">
          <span className="text-[11px] font-semibold tracking-wide" style={{ color: secondaryColor }}>AGE</span>
          <span className="text-[22px] font-bold" style={{ color: secondaryColor }}>4+</span>
          <span className="text-[11px]" style={{ color: secondaryColor }}>Years Old</span>
        </div>
        <div className="w-px h-10" style={{ backgroundColor: separatorColor }} />
        <div className="flex flex-col items-center flex-1">
          <span className="text-[11px] font-semibold tracking-wide" style={{ color: secondaryColor }}>CHART</span>
          <span className="text-[22px] font-bold" style={{ color: secondaryColor }}>#1</span>
          <span className="text-[11px]" style={{ color: secondaryColor }}>Bisnis</span>
        </div>
        <div className="w-px h-10" style={{ backgroundColor: separatorColor }} />
        <div className="flex flex-col items-center flex-1">
          <span className="text-[11px] font-semibold tracking-wide" style={{ color: secondaryColor }}>DEVELOPER</span>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={secondaryColor} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
          </svg>
          <span className="text-[11px]" style={{ color: secondaryColor }}>Indohair</span>
        </div>
      </div>

      {/* What's New */}
      <div className="px-5 py-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[22px] font-bold" style={{ color: textColor }}>What&apos;s New</span>
          <span className="text-[17px]" style={{ color: accent }}>Version History</span>
        </div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[15px]" style={{ color: secondaryColor }}>Version 2.1</span>
          <span className="text-[15px]" style={{ color: secondaryColor }}>1w ago</span>
        </div>
        <p className="text-[15px]" style={{ color: textColor }}>- Bug fixes and performance improvements.</p>
      </div>

      {/* Preview */}
      <div className="px-5 py-4">
        <span className="text-[22px] font-bold block mb-3" style={{ color: textColor }}>Preview</span>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="min-w-[200px] h-[420px] rounded-[23px] flex items-center justify-center shrink-0" style={{ backgroundColor: dark ? "rgb(28,28,30)" : "rgb(242,242,247)" }}>
              <div className="text-center p-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center mx-auto mb-3">
                  <span className="text-white text-xl font-bold">IH</span>
                </div>
                <p className="text-[13px] font-medium" style={{ color: secondaryColor }}>
                  {i === 1 ? "Dashboard Inventori" : i === 2 ? "Manajemen Stok" : "Laporan Analitik"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ TAB: STOK ============

function StockTab({ dark }: { dark: boolean }) {
  const [filter, setFilter] = useState<"all" | "low" | "critical">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const textColor = dark ? "white" : "black";
  const secondaryColor = dark ? "rgb(235,235,245)" : "rgb(60,60,67)";
  const cardBg = dark ? "rgb(28,28,30)" : "rgb(242,242,247)";
  const inputBg = dark ? "rgba(118,118,128,0.24)" : "rgba(118,118,128,0.12)";
  const accent = dark ? "rgb(10,132,255)" : "rgb(0,122,255)";
  const separatorColor = dark ? "rgba(84,84,88,0.65)" : "rgba(60,60,67,0.18)";

  const totalStock = stockItems.reduce((sum, item) => sum + item.stock, 0);
  const lowCount = stockItems.filter((i) => i.status === "low").length;
  const criticalCount = stockItems.filter((i) => i.status === "critical").length;

  const filtered = stockItems.filter((item) => {
    const matchFilter = filter === "all" || item.status === filter;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchSearch;
  });

  const statusColor = (s: string) => {
    if (s === "critical") return dark ? "rgb(255,69,58)" : "rgb(255,59,48)";
    if (s === "low") return dark ? "rgb(255,214,10)" : "rgb(255,204,0)";
    return dark ? "rgb(48,209,88)" : "rgb(52,199,89)";
  };

  const statusLabel = (s: string) => {
    if (s === "critical") return "Kritis";
    if (s === "low") return "Rendah";
    return "Aman";
  };

  const formatRp = (n: number) => "Rp " + n.toLocaleString("id-ID");

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Large Title */}
      <div className="px-5 pt-2 pb-1">
        <h1 className="text-[34px] font-bold" style={{ color: textColor }}>Stok</h1>
      </div>

      {/* Search Bar */}
      <div className="px-5 pb-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-[10px]" style={{ backgroundColor: inputBg }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Cari produk..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-[17px] w-full"
            style={{ color: textColor }}
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="flex gap-2 px-5 pb-4">
        <div className="flex-1 p-3 rounded-[13px]" style={{ backgroundColor: cardBg }}>
          <span className="text-[11px] font-semibold tracking-wide block" style={{ color: secondaryColor }}>TOTAL ITEM</span>
          <span className="text-[28px] font-bold block mt-0.5" style={{ color: textColor }}>{stockItems.length}</span>
          <span className="text-[13px]" style={{ color: secondaryColor }}>{totalStock} unit</span>
        </div>
        <div className="flex-1 p-3 rounded-[13px]" style={{ backgroundColor: cardBg }}>
          <span className="text-[11px] font-semibold tracking-wide block" style={{ color: secondaryColor }}>RENDAH</span>
          <span className="text-[28px] font-bold block mt-0.5" style={{ color: "rgb(255,204,0)" }}>{lowCount}</span>
          <span className="text-[13px]" style={{ color: secondaryColor }}>perlu restock</span>
        </div>
        <div className="flex-1 p-3 rounded-[13px]" style={{ backgroundColor: cardBg }}>
          <span className="text-[11px] font-semibold tracking-wide block" style={{ color: secondaryColor }}>KRITIS</span>
          <span className="text-[28px] font-bold block mt-0.5" style={{ color: dark ? "rgb(255,69,58)" : "rgb(255,59,48)" }}>{criticalCount}</span>
          <span className="text-[13px]" style={{ color: secondaryColor }}>segera restock</span>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 px-5 pb-3">
        {([["all", "Semua"], ["low", "Rendah"], ["critical", "Kritis"]] as const).map(([key, label]) => {
          const isActive = filter === key;
          return (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className="px-4 py-1.5 rounded-full text-[13px] font-medium border-none cursor-pointer transition-all"
              style={{
                backgroundColor: isActive ? accent : cardBg,
                color: isActive ? "white" : secondaryColor,
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Stock List */}
      <div className="px-5">
        <div className="rounded-[13px] overflow-hidden" style={{ backgroundColor: cardBg }}>
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center px-4 py-3"
              style={{ borderBottom: idx < filtered.length - 1 ? `0.5px solid ${separatorColor}` : "none" }}
            >
              {/* Status dot */}
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 shrink-0" style={{ backgroundColor: `${statusColor(item.status)}20` }}>
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: statusColor(item.status) }} />
              </div>
              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-medium truncate" style={{ color: textColor }}>{item.name}</p>
                <p className="text-[13px]" style={{ color: secondaryColor }}>{item.category} · {formatRp(item.price)}</p>
              </div>
              {/* Stock count */}
              <div className="text-right ml-2 shrink-0">
                <p className="text-[17px] font-semibold" style={{ color: statusColor(item.status) }}>{item.stock}</p>
                <p className="text-[11px]" style={{ color: secondaryColor }}>{statusLabel(item.status)}</p>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="py-8 text-center">
              <p className="text-[15px]" style={{ color: secondaryColor }}>Tidak ada produk ditemukan</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom spacing */}
      <div className="h-4" />
    </div>
  );
}

// ============ TAB: PRODUK ============

function ProductsTab({ dark }: { dark: boolean }) {
  const textColor = dark ? "white" : "black";
  const secondaryColor = dark ? "rgb(235,235,245)" : "rgb(60,60,67)";
  const cardBg = dark ? "rgb(28,28,30)" : "rgb(242,242,247)";
  const separatorColor = dark ? "rgba(84,84,88,0.65)" : "rgba(60,60,67,0.18)";

  const categories = ["Perawatan", "Treatment", "Pewarnaan", "Styling"];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-5 pt-2 pb-4">
        <h1 className="text-[34px] font-bold" style={{ color: textColor }}>Produk</h1>
      </div>

      {categories.map((cat) => {
        const items = stockItems.filter((i) => i.category === cat);
        return (
          <div key={cat} className="px-5 mb-4">
            <p className="text-[13px] font-semibold tracking-wide uppercase mb-2 px-1" style={{ color: secondaryColor }}>{cat}</p>
            <div className="rounded-[13px] overflow-hidden" style={{ backgroundColor: cardBg }}>
              {items.map((item, idx) => (
                <div key={item.id} className="flex items-center justify-between px-4 py-3" style={{ borderBottom: idx < items.length - 1 ? `0.5px solid ${separatorColor}` : "none" }}>
                  <div>
                    <p className="text-[15px] font-medium" style={{ color: textColor }}>{item.name}</p>
                    <p className="text-[13px]" style={{ color: secondaryColor }}>Rp {item.price.toLocaleString("id-ID")}</p>
                  </div>
                  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
                    <path d="M1 1l6 6-6 6" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <div className="h-4" />
    </div>
  );
}

// ============ TAB: LAPORAN ============

function ReportsTab({ dark }: { dark: boolean }) {
  const textColor = dark ? "white" : "black";
  const secondaryColor = dark ? "rgb(235,235,245)" : "rgb(60,60,67)";
  const cardBg = dark ? "rgb(28,28,30)" : "rgb(242,242,247)";
  const accent = dark ? "rgb(10,132,255)" : "rgb(0,122,255)";
  const green = dark ? "rgb(48,209,88)" : "rgb(52,199,89)";

  const barData = [65, 45, 80, 55, 90, 70, 85];
  const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const maxBar = Math.max(...barData);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-5 pt-2 pb-4">
        <h1 className="text-[34px] font-bold" style={{ color: textColor }}>Laporan</h1>
      </div>

      {/* Revenue card */}
      <div className="px-5 mb-4">
        <div className="p-4 rounded-[13px]" style={{ backgroundColor: cardBg }}>
          <span className="text-[11px] font-semibold tracking-wide" style={{ color: secondaryColor }}>PENDAPATAN MINGGU INI</span>
          <div className="flex items-end gap-2 mt-1">
            <span className="text-[34px] font-bold" style={{ color: textColor }}>Rp 28.5M</span>
            <span className="text-[15px] font-medium pb-1.5" style={{ color: green }}>+12.4%</span>
          </div>

          {/* Bar chart */}
          <div className="flex items-end justify-between gap-2 mt-4 h-[100px]">
            {barData.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-[4px] transition-all" style={{ height: `${(val / maxBar) * 80}px`, backgroundColor: accent, opacity: 0.8 }} />
                <span className="text-[10px]" style={{ color: secondaryColor }}>{days[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="flex gap-2 px-5 mb-4">
        <div className="flex-1 p-3 rounded-[13px]" style={{ backgroundColor: cardBg }}>
          <span className="text-[11px] font-semibold tracking-wide block" style={{ color: secondaryColor }}>TRANSAKSI</span>
          <span className="text-[22px] font-bold" style={{ color: textColor }}>342</span>
        </div>
        <div className="flex-1 p-3 rounded-[13px]" style={{ backgroundColor: cardBg }}>
          <span className="text-[11px] font-semibold tracking-wide block" style={{ color: secondaryColor }}>PRODUK TERJUAL</span>
          <span className="text-[22px] font-bold" style={{ color: textColor }}>1,247</span>
        </div>
      </div>

      {/* Top products */}
      <div className="px-5 mb-4">
        <p className="text-[13px] font-semibold tracking-wide uppercase mb-2 px-1" style={{ color: secondaryColor }}>PRODUK TERLARIS</p>
        <div className="rounded-[13px] overflow-hidden" style={{ backgroundColor: cardBg }}>
          {stockItems.slice(0, 5).map((item, idx) => (
            <div key={item.id} className="flex items-center px-4 py-3" style={{ borderBottom: idx < 4 ? `0.5px solid ${dark ? "rgba(84,84,88,0.65)" : "rgba(60,60,67,0.18)"}` : "none" }}>
              <span className="text-[15px] font-bold w-6" style={{ color: accent }}>{idx + 1}</span>
              <div className="flex-1">
                <p className="text-[15px] font-medium" style={{ color: textColor }}>{item.name}</p>
                <p className="text-[13px]" style={{ color: secondaryColor }}>{item.category}</p>
              </div>
              <span className="text-[15px] font-semibold" style={{ color: secondaryColor }}>{Math.floor(Math.random() * 80 + 20)} terjual</span>
            </div>
          ))}
        </div>
      </div>
      <div className="h-4" />
    </div>
  );
}

// ============ TAB: CARI ============

function SearchTab({ dark }: { dark: boolean }) {
  const [query, setQuery] = useState("");
  const textColor = dark ? "white" : "black";
  const secondaryColor = dark ? "rgb(235,235,245)" : "rgb(60,60,67)";
  const inputBg = dark ? "rgba(118,118,128,0.24)" : "rgba(118,118,128,0.12)";
  const cardBg = dark ? "rgb(28,28,30)" : "rgb(242,242,247)";
  const separatorColor = dark ? "rgba(84,84,88,0.65)" : "rgba(60,60,67,0.18)";

  const results = query
    ? stockItems.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()) || i.category.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-5 pt-2 pb-1">
        <h1 className="text-[34px] font-bold" style={{ color: textColor }}>Cari</h1>
      </div>
      <div className="px-5 pb-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-[10px]" style={{ backgroundColor: inputBg }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input type="text" placeholder="Produk, kategori..." value={query} onChange={(e) => setQuery(e.target.value)} className="bg-transparent border-none outline-none text-[17px] w-full" style={{ color: textColor }} />
        </div>
      </div>

      {query ? (
        <div className="px-5">
          <p className="text-[13px] font-semibold tracking-wide uppercase mb-2 px-1" style={{ color: secondaryColor }}>
            {results.length} HASIL
          </p>
          <div className="rounded-[13px] overflow-hidden" style={{ backgroundColor: cardBg }}>
            {results.map((item, idx) => (
              <div key={item.id} className="flex items-center justify-between px-4 py-3" style={{ borderBottom: idx < results.length - 1 ? `0.5px solid ${separatorColor}` : "none" }}>
                <div>
                  <p className="text-[15px] font-medium" style={{ color: textColor }}>{item.name}</p>
                  <p className="text-[13px]" style={{ color: secondaryColor }}>{item.category} · Stok: {item.stock}</p>
                </div>
                <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
                  <path d="M1 1l6 6-6 6" />
                </svg>
              </div>
            ))}
            {results.length === 0 && (
              <div className="py-8 text-center">
                <p className="text-[15px]" style={{ color: secondaryColor }}>Tidak ditemukan</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="px-5">
          <p className="text-[13px] font-semibold tracking-wide uppercase mb-2 px-1" style={{ color: secondaryColor }}>KATEGORI</p>
          <div className="rounded-[13px] overflow-hidden" style={{ backgroundColor: cardBg }}>
            {["Perawatan", "Treatment", "Pewarnaan", "Styling"].map((cat, idx) => (
              <button key={cat} onClick={() => setQuery(cat)} className="flex items-center justify-between px-4 py-3 w-full bg-transparent border-none cursor-pointer text-left" style={{ borderBottom: idx < 3 ? `0.5px solid ${separatorColor}` : "none" }}>
                <span className="text-[17px]" style={{ color: textColor }}>{cat}</span>
                <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
                  <path d="M1 1l6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="h-4" />
    </div>
  );
}

// ============ MAIN SCREEN ============

function AppScreen({ dark }: { dark: boolean }) {
  const [activeTab, setActiveTab] = useState("stock");
  const bgColor = dark ? "black" : "white";
  const textColor = dark ? "white" : "black";
  const accent = dark ? "rgb(10,132,255)" : "rgb(0,122,255)";

  const navTitle = {
    home: "Indohair",
    products: "Produk",
    stock: "Stok",
    reports: "Laporan",
    search: "Cari",
  }[activeTab] || "Indohair";

  return (
    <div className="w-[393px] rounded-[40px] overflow-hidden flex flex-col shadow-2xl border" style={{ backgroundColor: bgColor, borderColor: dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)", height: "852px" }}>
      <StatusBar dark={dark} />

      {/* Navigation */}
      {activeTab === "home" ? (
        <div className="flex items-center justify-between px-4 h-[42px]">
          <div className="flex items-center gap-1 w-[130px]">
            <svg width="11" height="20" viewBox="0 0 11 20" fill="none">
              <path d="M10 1L1 10L10 19" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[17px]" style={{ color: accent }}>Search</span>
          </div>
          <span className="text-[17px] font-semibold" style={{ color: textColor }}>{navTitle}</span>
          <div className="w-[130px] flex justify-end">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
              <circle cx="8.5" cy="8.5" r="8" stroke={accent} strokeWidth="1.5" />
              <circle cx="8.5" cy="4.5" r="1" fill={accent} />
              <circle cx="8.5" cy="8.5" r="1" fill={accent} />
              <circle cx="8.5" cy="12.5" r="1" fill={accent} />
            </svg>
          </div>
        </div>
      ) : null}

      {/* Tab Content */}
      {activeTab === "home" && <HomeTab dark={dark} />}
      {activeTab === "products" && <ProductsTab dark={dark} />}
      {activeTab === "stock" && <StockTab dark={dark} />}
      {activeTab === "reports" && <ReportsTab dark={dark} />}
      {activeTab === "search" && <SearchTab dark={dark} />}

      <TabBar dark={dark} activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

// ============ PAGE ============

export default function Home() {
  const [showDark, setShowDark] = useState(false);

  return (
    <div className="min-h-screen bg-[#f2f2f7] dark:bg-[#1c1c1e] flex flex-col">
      {/* Header */}
      <div className="text-center pt-12 pb-8 px-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center font-bold text-white">IH</div>
          <h1 className="text-2xl font-bold text-black dark:text-white">Indohair Nusantara</h1>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Sistem Inventori Salon & Hair Care</p>

        <div className="inline-flex rounded-full bg-white dark:bg-[#2c2c2e] p-1 shadow-sm">
          <button onClick={() => setShowDark(false)} className={`px-6 py-2 rounded-full text-sm font-medium transition-all border-none cursor-pointer ${!showDark ? "bg-black text-white shadow-sm" : "bg-transparent text-gray-500"}`}>Light</button>
          <button onClick={() => setShowDark(true)} className={`px-6 py-2 rounded-full text-sm font-medium transition-all border-none cursor-pointer ${showDark ? "bg-white text-black shadow-sm" : "bg-transparent text-gray-500"}`}>Dark</button>
        </div>
      </div>

      {/* Phone Mockups */}
      <div className="flex-1 flex items-start justify-center gap-8 pb-16 px-4 overflow-x-auto">
        <div className={`transition-opacity duration-300 ${!showDark ? "opacity-100" : "opacity-30 hidden md:block"}`}>
          <p className="text-center text-sm text-gray-400 mb-4 font-medium">Light</p>
          <AppScreen dark={false} />
        </div>
        <div className={`transition-opacity duration-300 ${showDark ? "opacity-100" : "opacity-30 hidden md:block"}`}>
          <p className="text-center text-sm text-gray-400 mb-4 font-medium">Dark</p>
          <AppScreen dark={true} />
        </div>
      </div>
    </div>
  );
}
