// components/Jobs/JobCard.tsx
"use client";

import { useState } from "react";
import {
  Briefcase,
  Users,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";
import Card from "@/components/UI/Card";
import Button from "@/components/UI/Button";
import { Job } from "@/lib/types";
import { cn } from "@/lib/utils";

interface JobCardProps {
  job: Job;
  onView?: (job: Job) => void;
  onEdit?: (job: Job) => void;
  onDelete?: (job: Job) => void;
}

export default function JobCard({
  job,
  onView,
  onEdit,
  onDelete,
}: JobCardProps) {
  const [showActions, setShowActions] = useState(false);

  const getStatusColor = (status: Job["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "draft":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "closed":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <Card className="bg-black/40 border border-gray-800 hover:border-[#00D2BE]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#00D2BE]/10 group">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gray-900/50">
                <Briefcase className="h-5 w-5 text-[#00D2BE]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold group-hover:text-[#00D2BE] transition-colors">
                  {job.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs rounded-full border",
                      getStatusColor(job.status),
                    )}
                  >
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                  </span>
                  <span className="text-xs text-gray-500">
                    Created {formatDate(job.created_at)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowActions(!showActions)}
              className="p-2 rounded-lg hover:bg-gray-800/50 transition-colors"
            >
              <MoreVertical className="h-5 w-5 text-gray-400" />
            </button>

            {showActions && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-lg shadow-lg z-10">
                <div className="py-1">
                  {onView && (
                    <button
                      onClick={() => {
                        onView(job);
                        setShowActions(false);
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                      View Details
                    </button>
                  )}
                  {onEdit && (
                    <button
                      onClick={() => {
                        onEdit(job);
                        setShowActions(false);
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                      Edit Job
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => {
                        onDelete(job);
                        setShowActions(false);
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete Job
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Description Preview */}
        <p className="text-gray-400 text-sm mb-6 line-clamp-2">
          {job.description}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">
                {job.total_candidates} candidates
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-6 w-6 rounded-full border-2 border-black bg-gradient-to-r from-[#00D2BE] to-[#FF0000]"
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">Matched</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-gray-500" />
            <span className="text-xs text-gray-500">
              {job.required_skill_count} skills required
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-6">
          {onView && (
            <Button
              variant="outline"
              onClick={() => onView(job)}
              className="flex-1 bg-transparent border-gray-700 hover:border-[#00D2BE] hover:text-[#00D2BE]"
            >
              View Details
            </Button>
          )}
          {onEdit && (
            <Button
              variant="primary"
              onClick={() => onEdit(job)}
              className="flex-1 bg-gradient-to-r from-[#00D2BE] to-[#00D2BE]/80 hover:from-[#00D2BE]/90 hover:to-[#00D2BE]/70"
            >
              Manage
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
