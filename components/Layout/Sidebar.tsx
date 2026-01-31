"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Menu, X } from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  // "Create Job" dihapus karena sudah ada di dashboard
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-black/90 border border-gray-800"
      >
        {mobileOpen ? (
          <X className="h-5 w-5 text-[#00D2BE]" />
        ) : (
          <Menu className="h-5 w-5 text-[#00D2BE]" />
        )}
      </button>

      {/* Sidebar */}
      <aside
        className={`
        ${collapsed ? "w-20" : "w-64"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        fixed lg:relative h-full bg-black border-r border-gray-800 flex flex-col transition-all duration-300 z-40
      `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-center gap-3">
            <div className="relative">
              <div className="h-10 w-10 border-2 border-[#00D2BE] rounded-full flex items-center justify-center">
                <div className="h-6 w-6 border border-[#FF0000] rounded-full"></div>
              </div>
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-[#FF0000] rounded-full animate-pulse"></div>
            </div>
            {!collapsed && (
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-[#00D2BE] to-[#FF0000] bg-clip-text text-transparent">
                  Persona UGM
                </h1>
                <p className="text-xs text-gray-500">Job HR</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation - Hanya Dashboard */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center ${collapsed ? "justify-center" : "justify-start"} 
                  gap-3 px-4 py-3 rounded-lg transition-all duration-200 group
                  ${
                    isActive
                      ? "bg-gradient-to-r from-[#00D2BE]/20 to-transparent border-l-4 border-[#00D2BE] text-[#00D2BE]"
                      : "text-gray-400 hover:text-white hover:bg-gray-900/50"
                  }
                `}
              >
                <item.icon
                  className={`
                  h-5 w-5 
                  ${
                    isActive
                      ? "text-[#00D2BE]"
                      : "text-gray-500 group-hover:text-[#00D2BE]"
                  }
                `}
                />
                {!collapsed && <span className="font-medium">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Toggle Button */}
        <div className="p-4 border-t border-gray-800">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gray-900/50 hover:bg-gray-800/50 transition-colors text-gray-400 hover:text-white"
          >
            <div className="h-6 w-6 flex items-center justify-center">
              <div
                className={`h-3 w-0.5 bg-[#00D2BE] transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
              ></div>
            </div>
            {!collapsed && <span className="text-sm">Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
