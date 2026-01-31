"use client";

import { X, TrendingUp, Target, Award, Users } from "lucide-react";
import Modal from "@/components/UI/Modal";
import Button from "@/components/UI/Button";
import type { Candidate } from "@/lib/types";

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidates: Candidate[];
}

export default function CompareModal({
  isOpen,
  onClose,
  candidates,
}: CompareModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Compare Candidates"
      size="xl"
    >
      <div className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-900/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-[#00D2BE]" />
              <div className="text-lg font-bold">92</div>
            </div>
            <div className="text-xs text-gray-400">Average Score</div>
          </div>

          <div className="p-4 bg-gray-900/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-green-500" />
              <div className="text-lg font-bold">John Doe</div>
            </div>
            <div className="text-xs text-gray-400">Top Candidate</div>
          </div>

          <div className="p-4 bg-gray-900/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Award className="h-4 w-4 text-yellow-500" />
              <div className="text-lg font-bold">4.2</div>
            </div>
            <div className="text-xs text-gray-400">Avg Experience</div>
          </div>

          <div className="p-4 bg-gray-900/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-blue-500" />
              <div className="text-lg font-bold">{candidates.length}</div>
            </div>
            <div className="text-xs text-gray-400">Compared</div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 px-4 text-gray-400">Metric</th>
                {candidates.map((candidate) => (
                  <th key={candidate.id} className="text-left py-3 px-4">
                    {candidate.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800/50">
                <td className="py-3 px-4 text-gray-400">AI Score</td>
                {candidates.map((candidate) => (
                  <td key={candidate.id} className="py-3 px-4">
                    <div
                      className={`font-bold ${
                        candidate.ai_score >= 85
                          ? "text-green-400"
                          : candidate.ai_score >= 70
                            ? "text-yellow-400"
                            : "text-red-400"
                      }`}
                    >
                      {candidate.ai_score}
                    </div>
                  </td>
                ))}
              </tr>

              <tr className="border-b border-gray-800/50">
                <td className="py-3 px-4 text-gray-400">Status</td>
                {candidates.map((candidate) => (
                  <td key={candidate.id} className="py-3 px-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        candidate.status === "shortlisted"
                          ? "bg-green-500/20 text-green-400"
                          : candidate.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : candidate.status === "interviewed"
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {candidate.status}
                    </span>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="py-3 px-4 text-gray-400">Experience Level</td>
                {candidates.map((candidate) => (
                  <td key={candidate.id} className="py-3 px-4">
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#00D2BE] to-[#00D2BE]/70 rounded-full"
                        style={{ width: `${candidate.ai_score}%` }}
                      />
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* AI Recommendation */}
        <div className="p-4 bg-gradient-to-r from-gray-900/50 to-black/30 rounded-lg border border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-2 w-2 rounded-full bg-[#00D2BE] animate-pulse" />
            <h4 className="font-semibold">AI Recommendation</h4>
          </div>
          <p className="text-sm text-gray-300">
            Based on skill matching and experience analysis,{" "}
            <strong className="text-[#00D2BE]">
              {candidates[0]?.name || "John Doe"}
            </strong>{" "}
            shows the best alignment with job requirements.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-800">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-gray-700"
          >
            Close
          </Button>
          <Button
            variant="primary"
            className="bg-gradient-to-r from-[#00D2BE] to-[#00D2BE]/80"
          >
            Schedule Interviews
          </Button>
        </div>
      </div>
    </Modal>
  );
}
