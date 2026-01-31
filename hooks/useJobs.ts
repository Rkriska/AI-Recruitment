"use client";

import { useState, useCallback } from "react";
import { jobsApi } from "@/lib/api";
import type { Job } from "@/lib/types";

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJobs = useCallback(
    async (params?: { page?: number; limit?: number; search?: string }) => {
      setLoading(true);
      setError(null);

      try {
        const response = await jobsApi.getJobs(params);
        setJobs(response.data || []);
        return response;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch jobs");
        setJobs([]);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const createJob = useCallback(
    async (data: { title: string; description: string }) => {
      setLoading(true);
      setError(null);

      try {
        const response = await jobsApi.createJob(data);
        // Refresh jobs list after creating
        await fetchJobs();
        return response.data;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to create job");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchJobs],
  );

  const refresh = useCallback(() => {
    return fetchJobs();
  }, [fetchJobs]);

  return {
    // State
    jobs,
    loading,
    error,

    // Actions
    fetchJobs,
    createJob,
    refresh,

    // Setters
    setJobs,
    setError,
  };
}
