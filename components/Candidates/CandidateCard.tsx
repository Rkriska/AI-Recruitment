"use client";

import { User, Mail, Phone, Star, Calendar } from "lucide-react";
import Card from "@/components/UI/Card";
import Button from "@/components/UI/Button";
import type { Candidate } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CandidateCardProps {
  candidate: Candidate;
  onView?: (candidate: Candidate) => void;
}

export default function CandidateCard({
  candidate,
  onView,
}: CandidateCardProps) {
  // Status colors
  const getStatusColor = (status: Candidate["status"]) => {
    const colors = {
      shortlisted: "bg-green-500/20 text-green-400",
      pending: "bg-yellow-500/20 text-yellow-400",
      rejected: "bg-red-500/20 text-red-400",
      interviewed: "bg-blue-500/20 text-blue-400",
      hired: "bg-purple-500/20 text-purple-400",
    };
    return colors[status] || "bg-gray-500/20 text-gray-400";
  };

  // AI Score color
  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-400";
    if (score >= 70) return "text-yellow-400";
    return "text-red-400";
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Card className="bg-black/40 border border-gray-800 hover:border-[#00D2BE]/30 transition-colors">
      <div className="p-5">
        {/* Header with Avatar and Basic Info */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#00D2BE] to-[#FF0000] flex items-center justify-center">
              <User className="h-6 w-6 text-black" />
            </div>
            <div className="absolute -bottom-1 -right-1">
              <span
                className={cn(
                  "px-2 py-0.5 text-xs rounded-full",
                  getStatusColor(candidate.status),
                )}
              >
                {candidate.status.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold truncate">{candidate.name}</h3>
            <div className="flex flex-wrap gap-3 mt-1">
              <div className="flex items-center gap-1 text-sm text-gray-400">
                <Mail className="h-3 w-3" />
                <span className="truncate max-w-[120px]">
                  {candidate.email}
                </span>
              </div>
              {candidate.phone && (
                <div className="flex items-center gap-1 text-sm text-gray-400">
                  <Phone className="h-3 w-3" />
                  <span>{candidate.phone}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center p-2 bg-gray-900/30 rounded">
            <div
              className={cn(
                "text-xl font-bold",
                getScoreColor(candidate.ai_score),
              )}
            >
              {candidate.ai_score}
            </div>
            <div className="text-xs text-gray-400 mt-1">AI Score</div>
          </div>

          <div className="text-center p-2 bg-gray-900/30 rounded border-x border-gray-800">
            <div className="flex items-center justify-center gap-1">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-xl font-bold">
                {candidate.ai_score >= 85
                  ? "A"
                  : candidate.ai_score >= 70
                    ? "B"
                    : "C"}
              </span>
            </div>
            <div className="text-xs text-gray-400 mt-1">Grade</div>
          </div>

          <div className="text-center p-2 bg-gray-900/30 rounded">
            <div className="flex items-center justify-center gap-1 text-gray-300">
              <Calendar className="h-4 w-4" />
              <span className="text-sm">
                {formatDate(candidate.applied_at)}
              </span>
            </div>
            <div className="text-xs text-gray-400 mt-1">Applied</div>
          </div>
        </div>

        {/* Action Button */}
        {onView && (
          <Button
            variant="outline"
            onClick={() => onView(candidate)}
            className="w-full border-gray-700 hover:border-[#00D2BE] hover:text-[#00D2BE]"
            size="sm"
          >
            View Profile
          </Button>
        )}
      </div>
    </Card>
  );
}
