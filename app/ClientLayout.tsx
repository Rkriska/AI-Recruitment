"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/Layout/Sidebar";

// Pages yang TIDAK butuh sidebar
const noSidebarPages = ["/", "/login", "/auth"];

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showSidebar = !noSidebarPages.includes(pathname);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar - hanya untuk non-landing pages */}
      {showSidebar && <Sidebar />}

      {/* Main content */}
      <main className={`flex-1 ${showSidebar ? "pl-0 lg:pl-64" : ""}`}>
        <div className={`${showSidebar ? "p-4 lg:p-8" : ""}`}>{children}</div>
      </main>
    </div>
  );
}
