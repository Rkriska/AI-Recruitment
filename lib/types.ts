// ==================== CORE TYPES ====================

export interface Job {
  id: number;
  title: string;
  description?: string;
  status: "active" | "draft" | "closed";
  total_candidates: number;
  required_skill_count: number;
  created_at: string;
  updated_at?: string;
}

export interface Candidate {
  id: number;
  name: string;
  email: string;
  phone?: string;
  status: "pending" | "shortlisted" | "rejected" | "interviewed" | "hired";
  ai_score: number;
  applied_at: string;
  cv_url?: string;
}

export interface SkillTag {
  id: number;
  skill_name: string;
  required_level: "Beginner" | "Intermediate" | "Advanced";
  requirement_type: "required" | "preferred";
}

// ==================== API RESPONSE TYPES ====================

export interface ApiResponse<T> {
  data: T;
  message?: string;
  meta?: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

// ==================== FORM TYPES ====================

export interface CreateJobForm {
  title: string;
  description: string;
  status?: "draft" | "active";
}

export interface CreateSkillForm {
  skill_name: string;
  required_level: "Beginner" | "Intermediate" | "Advanced";
  requirement_type: "required" | "preferred";
}

// ==================== DASHBOARD TYPES ====================

export interface DashboardStats {
  total_jobs: number;
  active_jobs: number;
  total_candidates: number;
  pending_candidates: number;
  match_rate: number;
  recent_jobs?: Job[];
  recent_candidates?: Candidate[];
}
