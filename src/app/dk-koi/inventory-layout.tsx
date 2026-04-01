"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dk-koi/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/dk-koi/kolam", label: "Kolam", icon: "water" },
  { href: "/dk-koi/ikan", label: "Ikan", icon: "fish" },
  { href: "/dk-koi/pembelian", label: "Pembelian", icon: "cart" },
  { href: "/dk-koi/penjualan", label: "Penjualan", icon: "tag" },
];

function NavIcon({ icon, active }: { icon: string; active: boolean }) {
  const color = active ? "currentColor" : "currentColor";
  switch (icon) {
    case "grid":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
        </svg>
      );
    case "water":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22a7 7 0 007-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 007 7z" />
        </svg>
      );
    case "fish":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.46-3.44 6-7 6-3.56 0-7.56-2.54-8.5-6z" />
          <path d="M18 12v.5" />
          <path d="M6.5 12c-1.5 0-4.5.5-5.5 2 1-1.5 4-2 5.5-2z" />
          <path d="M6.5 12c-1.5 0-4.5-.5-5.5-2 1 1.5 4 2 5.5 2z" />
        </svg>
      );
    case "cart":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 002 1.58h9.78a2 2 0 001.95-1.57l1.65-7.43H5.12" />
        </svg>
      );
    case "tag":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      );
    default:
      return null;
  }
}

export default function InventoryLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card-bg border-r border-separator/10 flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-separator/10">
          <Link href="/dk-koi" className="block">
            <h1 className="text-xl font-bold text-foreground">DK <span className="text-blue-500">KOI</span></h1>
            <p className="text-xs text-secondary mt-1">Sistem Inventori</p>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-blue-500/10 text-blue-500"
                    : "text-secondary hover:bg-card-bg hover:text-foreground"
                }`}
              >
                <NavIcon icon={item.icon} active={active} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-separator/10">
          <Link href="/dk-koi" className="flex items-center gap-2 px-4 py-3 text-sm text-secondary hover:text-foreground rounded-xl transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 21v-8a1 1 0 00-1-1h-4a1 1 0 00-1 1v8" /><path d="M3 10a2 2 0 01.709-1.528l7-5.999a2 2 0 012.582 0l7 5.999A2 2 0 0121 10v9a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
            Landing Page
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
