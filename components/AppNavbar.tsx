"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItemBase =
  "rounded-md px-3 py-2 text-sm font-medium transition-colors";

export const AppNavbar = () => {
  const pathname = usePathname();

  const paymentActive = pathname === "/";
  const historyActive = pathname.startsWith("/history");

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
            SoluLab Assignment
          </p>

        </div>

        <nav className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1">
          <Link
            href="/"
            className={`${navItemBase} ${
              paymentActive
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Checkout
          </Link>
          <Link
            href="/history"
            className={`${navItemBase} ${
              historyActive
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            History
          </Link>
        </nav>
      </div>
    </header>
  );
};
