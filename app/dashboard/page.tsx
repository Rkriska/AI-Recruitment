"use client";

import { useState, useEffect } from "react";
import {
  Briefcase,
  Users,
  Target,
  Award,
  Search,
  Filter,
  Plus,
  BarChart3,
} from "lucide-react";
import Card from "@/components/UI/Card";
import Button from "@/components/UI/Button";
import Input from "@/components/UI/Input";
import LoadingSpinner from "@/components/UI/LoadingSpinner";
import { jobsApi, dashboardApi } from "@/lib/api";
import type { Job } from "@/lib/types";

export default function DashboardPage() {
  // State management
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"jobs" | "analytics">("jobs");
  const [statusFilter, setStatusFilter] = useState("all");
  const [apiError, setApiError] = useState<string | null>(null);

  // Fetch data on mount
  useEffect(() => {
    fetchAllData();
  }, []);

  // Fetch all data from API
  const fetchAllData = async () => {
    setLoading(true);
    setApiError(null);

    try {
      const [jobsResponse, statsResponse] = await Promise.all([
        jobsApi.getJobs({ limit: 10 }),
        dashboardApi.getStats(),
      ]);

      // Check if response has correct structure
      if (jobsResponse.data) {
        setJobs(jobsResponse.data);
      } else {
        throw new Error("Invalid jobs response structure");
      }

      if (statsResponse) {
        setStats(statsResponse);
      }
    } catch (error) {
      console.error("API Error:", error);
      setApiError(
        error instanceof Error ? error.message : "Failed to fetch data",
      );
      setJobs([]);
      setStats(null);
    } finally {
      setLoading(false);
    }
  };

  // Filter jobs based on search and status
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handle refresh
  const handleRefresh = () => {
    fetchAllData();
  };

  return (
    <div className="space-y-6 animate-fade-up">
      {/* API Error Alert */}
      {apiError && (
        <Card className="bg-red-500/10 border border-red-500/30">
          <div className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-400">
                  API Connection Error
                </h3>
                <p className="text-sm text-red-300">{apiError}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className="border-red-500 text-red-400 hover:bg-red-500/10"
              >
                Retry
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-gray-400">Manage your recruitment workflow</p>
          {jobs.length > 0 && !apiError && (
            <p className="text-sm text-[#00D2BE] mt-1">
              Connected to API • {jobs.length} jobs loaded
            </p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-gray-900/50 rounded-lg p-1 border border-gray-800">
            <button
              onClick={() => setActiveTab("jobs")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                activeTab === "jobs"
                  ? "bg-[#00D2BE] text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Active Jobs
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                activeTab === "analytics"
                  ? "bg-[#00D2BE] text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              Analytics
            </button>
          </div>

          <Button
            onClick={handleRefresh}
            variant="outline"
            className="border-gray-700 hover:border-gray-600"
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Cards - Show actual data */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          icon={Briefcase}
          value={stats?.total_jobs || jobs.length || 0}
          label="Total Jobs"
          color="#00D2BE"
          isLoading={loading && !stats}
        />
        <StatCard
          icon={Users}
          value={stats?.total_candidates || 0}
          label="Total Candidates"
          color="#FF0000"
          isLoading={loading && !stats}
        />
        <StatCard
          icon={Target}
          value={stats?.match_rate ? `${stats.match_rate}%` : "N/A"}
          label="Match Rate"
          color="#00D2BE"
          isLoading={loading && !stats}
        />
        <StatCard
          icon={Award}
          value={stats?.pending_candidates || 0}
          label="Pending Review"
          color="#FF0000"
          isLoading={loading && !stats}
        />
      </div>

      {/* Main Content */}
      {activeTab === "jobs" ? (
        <JobsSection
          jobs={filteredJobs}
          loading={loading}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onRefresh={handleRefresh}
          apiError={apiError}
        />
      ) : (
        <AnalyticsSection />
      )}

      {/* API Response Debug */}
      {!loading && !apiError && jobs.length > 0 && (
        <Card className="bg-gray-900/30 border border-gray-800 mt-8">
          <div className="p-4">
            <details>
              <summary className="cursor-pointer text-sm font-mono text-gray-400 hover:text-white">
                📦 Raw API Response (for debugging)
              </summary>
              <div className="mt-3 p-3 bg-black rounded-lg overflow-auto max-h-60">
                <pre className="text-xs text-gray-300">
                  {JSON.stringify(
                    {
                      jobs_count: jobs.length,
                      sample_job: jobs[0],
                      stats: stats,
                      meta: {
                        endpoint: "/api/jobs",
                        filtered_count: filteredJobs.length,
                        search_query: searchQuery,
                        status_filter: statusFilter,
                      },
                    },
                    null,
                    2,
                  )}
                </pre>
              </div>
            </details>
          </div>
        </Card>
      )}
    </div>
  );
}

// ==================== COMPONENT SECTIONS ====================

interface StatCardProps {
  icon: any;
  value: string | number;
  label: string;
  color: string;
  isLoading?: boolean;
}

function StatCard({
  icon: Icon,
  value,
  label,
  color,
  isLoading,
}: StatCardProps) {
  return (
    <Card className="bg-gradient-to-r from-gray-900/50 to-black/30 border border-gray-800">
      <div className="p-4">
        <div className="flex items-center gap-3">
          <div
            className="p-2 rounded-lg"
            style={{ backgroundColor: `${color}10` }}
          >
            <Icon className="h-5 w-5" style={{ color }} />
          </div>
          <div className="flex-1">
            {isLoading ? (
              <div className="animate-pulse">
                <div className="h-7 w-16 bg-gray-700 rounded mb-1"></div>
                <div className="h-4 w-20 bg-gray-800 rounded"></div>
              </div>
            ) : (
              <>
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm text-gray-400">{label}</div>
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

interface JobsSectionProps {
  jobs: Job[];
  loading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (filter: string) => void;
  onRefresh: () => void;
  apiError: string | null;
}

function JobsSection({
  jobs,
  loading,
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  onRefresh,
  apiError,
}: JobsSectionProps) {
  return (
    <>
      {/* Search and Filters */}
      <Card className="bg-black/40 border border-gray-800">
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Search jobs by title or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-900/50 border-gray-800 focus:border-[#00D2BE]"
                  disabled={loading || !!apiError}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-gray-900/50 border border-gray-800 rounded-lg focus:border-[#00D2BE] focus:ring-1 focus:ring-[#00D2BE] text-white appearance-none"
                  disabled={loading || !!apiError}
                >
                  <option value="all">All Jobs</option>
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <Button
                variant="outline"
                onClick={onRefresh}
                className="border-gray-700 hover:border-gray-600"
                disabled={loading}
              >
                {loading ? "Loading..." : "Refresh"}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Jobs List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">
            {loading ? "Loading..." : `${jobs.length} Jobs Found`}
          </h2>
          {jobs.length > 0 && (
            <span className="text-sm text-gray-400">From API: /api/jobs</span>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <LoadingSpinner size="lg" variant="primary" />
            <span className="ml-3 text-gray-400">Fetching from API...</span>
          </div>
        ) : apiError ? (
          <Card className="bg-black/40 border border-gray-800">
            <div className="text-center py-12">
              <div className="mx-auto h-16 w-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4 border border-red-500/30">
                <Search className="h-8 w-8 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                API Connection Failed
              </h3>
              <p className="text-gray-400 max-w-md mx-auto mb-4">
                Cannot fetch jobs from backend API. Please check:
              </p>
              <ul className="text-sm text-gray-400 text-left max-w-md mx-auto space-y-1 mb-4">
                <li>• Backend server running on port 3001</li>
                <li>• API endpoint: GET /api/jobs</li>
                <li>• Network connectivity</li>
                <li>• CORS configuration</li>
              </ul>
              <Button
                onClick={onRefresh}
                variant="outline"
                className="border-red-500 text-red-400 hover:bg-red-500/10"
              >
                Retry Connection
              </Button>
            </div>
          </Card>
        ) : jobs.length === 0 ? (
          <Card className="bg-black/40 border border-gray-800">
            <div className="text-center py-12">
              <div className="mx-auto h-16 w-16 bg-gray-900/50 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="h-8 w-8 text-gray-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No Jobs Available</h3>
              <p className="text-gray-400 max-w-md mx-auto">
                {searchQuery
                  ? "No jobs match your search criteria."
                  : "No jobs found in the database."}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Backend API is connected but returned empty data.
              </p>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function AnalyticsSection() {
  return (
    <Card className="bg-black/40 border border-gray-800">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 className="h-6 w-6 text-[#00D2BE]" />
          <div>
            <h3 className="text-lg font-semibold">Analytics & Compare</h3>
            <p className="text-sm text-gray-400">
              Real-time analytics dashboard
            </p>
          </div>
        </div>

        <div className="text-center py-12">
          <div className="mx-auto h-16 w-16 bg-gray-900/50 rounded-full flex items-center justify-center mb-4">
            <BarChart3 className="h-8 w-8 text-gray-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Analytics Coming Soon</h3>
          <p className="text-gray-400 max-w-md mx-auto">
            This section will display candidate comparisons, skill matching
            analytics, and AI insights once the backend API is fully
            implemented.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            📌 Required API endpoints:
          </p>
          <div className="text-xs font-mono text-gray-400 mt-2 space-y-1">
            <div>GET /api/jobs/{"{id}"}/candidates</div>
            <div>POST /api/jobs/{"{id}"}/candidates/compare</div>
            <div>GET /api/analytics/match-distribution</div>
          </div>
        </div>
      </div>
    </Card>
  );
}

// Simple Job Card Component
function JobCard({ job }: { job: Job }) {
  return (
    <Card className="bg-black/40 border border-gray-800 hover:border-[#00D2BE]/50 transition-all duration-300">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gray-900/50">
                <Briefcase className="h-5 w-5 text-[#00D2BE]" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">{job.title}</h3>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      job.status === "active"
                        ? "bg-green-500/20 text-green-400"
                        : job.status === "draft"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-gray-500/20 text-gray-400"
                    }`}
                  >
                    {job.status.toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-400">
                    {job.total_candidates} candidates
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {job.description && (
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {job.description}
          </p>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <div className="text-sm text-gray-500">
            Created: {new Date(job.created_at).toLocaleDateString()}
          </div>
          <div className="text-sm text-gray-500">ID: {job.id}</div>
        </div>

        <div className="mt-4 text-xs text-gray-500 font-mono bg-gray-900/30 p-2 rounded">
          API Fields: id, title, status, total_candidates, created_at
        </div>
      </div>
    </Card>
  );
}
