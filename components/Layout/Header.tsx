// components/Layout/Header.tsx
"use client";

import { useState } from "react";
import { Bell, Search, User, Menu } from "lucide-react";
import Input from "@/components/UI/Input";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="border-b border-gray-800 bg-black/90 backdrop-blur-sm">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 rounded-lg hover:bg-gray-800/50">
          <Menu className="h-5 w-5 text-gray-400" />
        </button>

        {/* Search */}
        <div className="flex-1 max-w-lg mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
            <Input
              type="search"
              placeholder="Search jobs, candidates, skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-900/50 border-gray-800 focus:border-[#00D2BE] w-full"
            />
          </div>
        </div>

        {/* Right: User Info & Notifications */}
        <div className="flex items-center gap-4">
          {/* Notification Bell */}
          <button className="relative p-2 rounded-lg hover:bg-gray-800/50 transition-colors">
            <Bell className="h-5 w-5 text-gray-400" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-[#FF0000] rounded-full"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-[#00D2BE] to-[#FF0000] flex items-center justify-center">
              <User className="h-4 w-4 text-black" />
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-medium">Admin Recruiter</div>
              <div className="text-xs text-gray-400">GDGOC HR Team</div>
            </div>
          </div>
        </div>
      </div>

      {/* F1 Stripes */}
      <div className="h-1 bg-gradient-to-r from-[#00D2BE] via-black to-[#FF0000]"></div>
    </header>
  );
}
