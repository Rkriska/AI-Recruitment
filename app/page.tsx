"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/UI/Button";
import Card from "@/components/UI/Card";
import Input from "@/components/UI/Input";

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple auth - langsung redirect ke dashboard
    console.log("Login attempt:", { email, password });
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-sm animate-fade-up">
        {/* Logo Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="relative">
              <div className="w-12 h-12 border-2 border-[#00D2BE] rounded-full flex items-center justify-center">
                <div className="w-8 h-8 border border-[#FF0000] rounded-full"></div>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#FF0000] rounded-full animate-pulse"></div>
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#00D2BE] to-[#FF0000] bg-clip-text text-transparent">
            GDGOC
          </h1>
          <p className="text-gray-400 text-sm mt-1">AI Recruitment Platform</p>
        </div>

        {/* Login Card */}
        <Card className="border border-gray-800 bg-black/30 backdrop-blur-sm">
          <div className="p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="recruiter@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm bg-gray-900/30 border-gray-700 focus:border-[#00D2BE] py-2"
                    size="sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">
                    Password
                  </label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-sm bg-gray-900/30 border-gray-700 focus:border-[#00D2BE] py-2"
                    size="sm"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full text-sm py-2 bg-gradient-to-r from-[#00D2BE] to-[#00D2BE]/80 hover:from-[#00D2BE]/90 hover:to-[#00D2BE]/70"
              >
                Sign In
              </Button>

              {/* Demo Mode Button */}
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => router.push("/dashboard")}
                  className="text-xs text-[#00D2BE] hover:text-[#00D2BE]/80 transition-colors"
                >
                  Or continue with demo mode →
                </button>
              </div>
            </form>
          </div>
        </Card>

        {/* Stats Preview */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="bg-black/20 border border-gray-800/50 rounded p-3 text-center">
            <div className="text-lg font-bold text-[#00D2BE]">1.2K+</div>
            <div className="text-xs text-gray-400">Candidates</div>
          </div>
          <div className="bg-black/20 border border-gray-800/50 rounded p-3 text-center">
            <div className="text-lg font-bold text-[#FF0000]">98%</div>
            <div className="text-xs text-gray-400">Accuracy</div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-gray-500">
            AI-powered recruitment with Mercedes F1 design
          </p>
        </div>
      </div>
    </div>
  );
}
