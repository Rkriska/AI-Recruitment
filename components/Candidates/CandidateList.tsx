"use client";

import { useState } from "react";
import { Users, Filter, Download } from "lucide-react";
import Card from "@/components/UI/Card";
import Button from "@/components/UI/Button";
import Input from "@/components/UI/Input";
import CandidateCard from "./CandidateCard";
import type { Candidate } from "@/lib/types";

interface CandidateListProps {
  jobId?: number;
  onCompareCandidates?: (candidates: Candidate[]) => void;
}

const mockCandidates: Candidate[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+628123456789",
    status: "shortlisted",
    ai_score: 92,
    applied_at: "2024-01-28T10:00:00Z",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+628987654321",
    status: "pending",
    ai_score: 78,
    applied_at: "2024-01-27T14:30:00Z",
  },
  {
    id: 3,
    name: "Robert Johnson",
    email: "robert.j@example.com",
    phone: "+628555555555",
    status: "interviewed",
    ai_score: 85,
    applied_at: "2024-01-26T09:15:00Z",
  },
];

export default function CandidateList({
  onCompareCandidates,
}: CandidateListProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedCandidates, setSelectedCandidates] = useState<number[]>([]);

  // Filter candidates
  const filteredCandidates = mockCandidates.filter((candidate) => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(search.toLowerCase()) ||
      candidate.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || candidate.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handle candidate selection for comparison
  const toggleCandidateSelection = (id: number) => {
    setSelectedCandidates((prev) =>
      prev.includes(id)
        ? prev.filter((candidateId) => candidateId !== id)
        : [...prev, id],
    );
  };

  // Handle compare action
  const handleCompare = () => {
    const selected = mockCandidates.filter((c) =>
      selectedCandidates.includes(c.id),
    );
    onCompareCandidates?.(selected);
    setSelectedCandidates([]);
  };

  return (
    <Card className="bg-black/40 border border-gray-800">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#00D2BE]/10">
              <Users className="h-5 w-5 text-[#00D2BE]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Candidates</h3>
              <p className="text-sm text-gray-400">
                {filteredCandidates.length} candidates found
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {selectedCandidates.length >= 2 && (
              <Button
                variant="primary"
                onClick={handleCompare}
                className="bg-gradient-to-r from-[#00D2BE] to-[#00D2BE]/80"
                size="sm"
              >
                Compare ({selectedCandidates.length})
              </Button>
            )}
            <Button variant="outline" size="sm" className="border-gray-700">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Search candidates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-900/50 border-gray-800"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-900/50 border border-gray-800 rounded-lg text-white appearance-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="interviewed">Interviewed</option>
                <option value="rejected">Rejected</option>
                <option value="hired">Hired</option>
              </select>
            </div>
          </div>
        </div>

        {/* Candidates Grid */}
        {filteredCandidates.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            No candidates found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCandidates.map((candidate) => (
              <div key={candidate.id} className="relative">
                {selectedCandidates.includes(candidate.id) && (
                  <div className="absolute top-2 right-2 z-10">
                    <div className="h-5 w-5 bg-[#00D2BE] rounded-full flex items-center justify-center">
                      <span className="text-xs text-black font-bold">✓</span>
                    </div>
                  </div>
                )}
                <div
                  className={`cursor-pointer transition-transform ${
                    selectedCandidates.includes(candidate.id)
                      ? "ring-2 ring-[#00D2BE] scale-[1.02]"
                      : ""
                  }`}
                  onClick={() => toggleCandidateSelection(candidate.id)}
                >
                  <CandidateCard
                    candidate={candidate}
                    onView={() => console.log("View", candidate)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Selection Info */}
        {selectedCandidates.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-800 text-sm text-gray-400">
            {selectedCandidates.length} candidate(s) selected for comparison
          </div>
        )}
      </div>
    </Card>
  );
}
