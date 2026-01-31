// components/Layout/TabsNavigation.tsx
"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
  icon?: LucideIcon;
  count?: number;
}

interface TabsNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  variant?: "default" | "dashboard" | "jobs";
  className?: string;
}

export default function TabsNavigation({
  tabs,
  activeTab,
  onTabChange,
  variant = "default",
  className,
}: TabsNavigationProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "dashboard":
        return "bg-gray-900/50 border border-gray-800 rounded-xl";
      case "jobs":
        return "border-b border-gray-800";
      default:
        return "bg-black/40 rounded-lg";
    }
  };

  const getTabStyles = (isActive: boolean) => {
    switch (variant) {
      case "dashboard":
        return cn(
          "px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200",
          isActive
            ? "bg-gradient-to-r from-[#00D2BE]/20 to-transparent text-[#00D2BE] border border-[#00D2BE]/30"
            : "text-gray-400 hover:text-white hover:bg-gray-800/50",
        );
      case "jobs":
        return cn(
          "px-4 py-3 text-sm font-medium border-b-2 transition-colors duration-200",
          isActive
            ? "text-[#00D2BE] border-[#00D2BE]"
            : "text-gray-400 border-transparent hover:text-gray-300 hover:border-gray-700",
        );
      default:
        return cn(
          "px-4 py-2 text-sm font-medium rounded-md transition-colors",
          isActive
            ? "bg-[#00D2BE] text-black"
            : "text-gray-400 hover:text-white hover:bg-gray-800",
        );
    }
  };

  return (
    <div className={cn("w-full", getVariantStyles(), className)}>
      <div
        className={`flex ${variant === "jobs" ? "space-x-1" : "space-x-2"} p-2`}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex items-center gap-2 transition-all duration-200",
                getTabStyles(isActive),
              )}
            >
              {Icon && <Icon className="h-4 w-4" />}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "px-2 py-0.5 text-xs rounded-full",
                    isActive
                      ? "bg-black/20 text-[#00D2BE]"
                      : "bg-gray-800 text-gray-400",
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
