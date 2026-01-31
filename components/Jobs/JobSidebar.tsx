// components/Jobs/JobSidebar.tsx - Versi lengkap
"use client";

import { useState, useRef, useEffect } from "react";
import {
  X,
  Upload,
  FileText,
  User,
  Mail,
  Phone,
  Briefcase,
  Award,
  CheckCircle,
  AlertCircle,
  Eye,
  Users,
  Download,
  Star,
  Calendar,
} from "lucide-react";
import { Job, Candidate } from "@/lib/types";
import { candidatesApi } from "@/lib/api";
import Button from "@/components/UI/Button";
import LoadingSpinner from "@/components/UI/LoadingSpinner";
import Card from "@/components/UI/Card";

interface JobSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job;
  onUploadSuccess?: () => void;
}

export default function JobSidebar({
  isOpen,
  onClose,
  job,
  onUploadSuccess,
}: JobSidebarProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [showCVList, setShowCVList] = useState(false); // New state for CV list
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loadingCandidates, setLoadingCandidates] = useState(false);
  const [candidateInfo, setCandidateInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && showCVList) {
      fetchCandidates();
    }
  }, [isOpen, showCVList]);

  const fetchCandidates = async () => {
    setLoadingCandidates(true);
    try {
      // Mock candidates data
      setTimeout(() => {
        const mockCandidates: Candidate[] = [
          {
            id: 1,
            name: "John Doe",
            email: "john.doe@example.com",
            phone: "+62 812 3456 7890",
            status: "pending",
            ai_score: 85,
            applied_at: "2024-01-20T10:00:00Z",
            cv_url: "/sample-cv.pdf",
          },
          {
            id: 2,
            name: "Jane Smith",
            email: "jane.smith@example.com",
            phone: "+62 813 4567 8901",
            status: "shortlisted",
            ai_score: 92,
            applied_at: "2024-01-19T14:30:00Z",
            cv_url: "/sample-cv.pdf",
          },
          {
            id: 3,
            name: "Robert Johnson",
            email: "robert.j@example.com",
            phone: "+62 814 5678 9012",
            status: "pending",
            ai_score: 78,
            applied_at: "2024-01-18T09:15:00Z",
            cv_url: "/sample-cv.pdf",
          },
          {
            id: 4,
            name: "Sarah Williams",
            email: "sarah.w@example.com",
            phone: "+62 815 6789 0123",
            status: "rejected",
            ai_score: 65,
            applied_at: "2024-01-17T16:45:00Z",
            cv_url: "/sample-cv.pdf",
          },
          {
            id: 5,
            name: "Michael Brown",
            email: "michael.b@example.com",
            phone: "+62 816 7890 1234",
            status: "interviewed",
            ai_score: 88,
            applied_at: "2024-01-16T11:20:00Z",
            cv_url: "/sample-cv.pdf",
          },
        ];
        setCandidates(mockCandidates);
        setLoadingCandidates(false);
      }, 1000);
    } catch (error) {
      console.error("Failed to fetch candidates:", error);
      setLoadingCandidates(false);
    }
  };

  if (!isOpen) return null;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.includes("pdf") && !file.type.includes("document")) {
      alert("Please upload a PDF or Word document");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size should be less than 5MB");
      return;
    }

    setUploadedFile(file);

    // Simulate AI extracting info from CV
    setTimeout(() => {
      setCandidateInfo({
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+62 812 3456 7890",
      });
      setShowPreview(true);
    }, 1000);
  };

  const handleUpload = async () => {
    if (!uploadedFile) return;

    setIsUploading(true);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      onUploadSuccess?.();
      onClose();

      setUploadedFile(null);
      setUploadProgress(0);
      setShowPreview(false);
      setCandidateInfo({ name: "", email: "", phone: "" });
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Upload failed. Please try again.");
    } finally {
      clearInterval(interval);
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleViewCV = (candidate: Candidate) => {
    // For now, just alert. Later can integrate with API
    alert(
      `Viewing CV of ${candidate.name}\nEmail: ${candidate.email}\nAI Score: ${candidate.ai_score}`,
    );
  };

  const handleDownloadCV = (candidate: Candidate) => {
    // Simulate download
    alert(`Downloading CV of ${candidate.name}`);
  };

  const getStatusColor = (status: Candidate["status"]) => {
    switch (status) {
      case "shortlisted":
        return "bg-green-500/20 text-green-400";
      case "pending":
        return "bg-yellow-500/20 text-yellow-400";
      case "rejected":
        return "bg-red-500/20 text-red-400";
      case "interviewed":
        return "bg-blue-500/20 text-blue-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full md:w-1/2 lg:w-1/3 bg-black border-l border-gray-800 z-50 transform transition-transform duration-300">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold">
                  {showCVList ? "Applicants for" : "Apply for"} Position
                </h2>
                <p className="text-sm text-gray-400">{job.title}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Briefcase className="h-4 w-4 text-[#00D2BE]" />
              <span className="text-gray-400">
                {job.total_candidates} applicants
              </span>
              <span className="text-gray-600">•</span>
              <span className="text-gray-400">
                {job.required_skill_count} skills required
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {showCVList ? (
              /* CV List View */
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">
                    Applicants ({candidates.length})
                  </h3>
                  <button
                    onClick={() => setShowCVList(false)}
                    className="text-sm text-[#00D2BE] hover:text-[#00D2BE]/80"
                  >
                    ← Back to Upload
                  </button>
                </div>

                {loadingCandidates ? (
                  <div className="flex items-center justify-center h-48">
                    <LoadingSpinner size="lg" variant="primary" />
                  </div>
                ) : (
                  <div className="space-y-3">
                    {candidates.map((candidate) => (
                      <Card
                        key={candidate.id}
                        className="bg-gray-900/30 border border-gray-800"
                      >
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-[#00D2BE] to-[#FF0000] flex items-center justify-center">
                                <User className="h-5 w-5 text-black" />
                              </div>
                              <div>
                                <h4 className="font-medium">
                                  {candidate.name}
                                </h4>
                                <p className="text-sm text-gray-400">
                                  {candidate.email}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${getStatusColor(candidate.status)}`}
                            >
                              {candidate.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-4 mb-3">
                            <div className="text-center">
                              <div
                                className={`text-lg font-bold ${
                                  candidate.ai_score >= 85
                                    ? "text-green-400"
                                    : candidate.ai_score >= 70
                                      ? "text-yellow-400"
                                      : "text-red-400"
                                }`}
                              >
                                {candidate.ai_score}
                              </div>
                              <div className="text-xs text-gray-400">
                                AI Score
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 text-lg font-bold">
                                <Star className="h-4 w-4 text-yellow-500" />
                                {candidate.ai_score >= 85
                                  ? "High"
                                  : candidate.ai_score >= 70
                                    ? "Medium"
                                    : "Low"}
                              </div>
                              <div className="text-xs text-gray-400">Match</div>
                            </div>
                            <div className="text-center">
                              <div className="text-lg font-bold flex items-center justify-center gap-1">
                                <Calendar className="h-4 w-4 text-gray-400" />
                                {new Date(
                                  candidate.applied_at,
                                ).toLocaleDateString("id-ID")}
                              </div>
                              <div className="text-xs text-gray-400">
                                Applied
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewCV(candidate)}
                              className="flex-1 border-gray-700 hover:border-gray-600"
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View CV
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDownloadCV(candidate)}
                              className="flex-1 border-[#00D2BE] text-[#00D2BE] hover:bg-[#00D2BE]/10"
                            >
                              <Download className="h-3 w-3 mr-1" />
                              Download
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            ) : !uploadedFile ? (
              /* Upload Area */
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  isDragging
                    ? "border-[#00D2BE] bg-[#00D2BE]/5"
                    : "border-gray-700"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="mx-auto h-16 w-16 rounded-full bg-gray-900/50 flex items-center justify-center mb-4">
                  <Upload className="h-8 w-8 text-gray-400" />
                </div>

                <h3 className="text-lg font-semibold mb-2">
                  {isDragging ? "Drop your CV here" : "Upload Your CV"}
                </h3>

                <p className="text-gray-400 mb-6">
                  Upload your resume (PDF or Word). Our AI will analyze it
                  automatically.
                </p>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                />

                <Button
                  onClick={triggerFileInput}
                  variant="outline"
                  className="border-[#00D2BE] text-[#00D2BE] hover:bg-[#00D2BE]/10 mb-3"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Select CV File
                </Button>

                <div className="mt-4">
                  <Button
                    onClick={() => setShowCVList(true)}
                    variant="ghost"
                    className="text-sm text-gray-400 hover:text-white"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    View Existing Applicants ({job.total_candidates})
                  </Button>
                </div>

                <p className="text-xs text-gray-500 mt-4">
                  Max file size: 5MB • Supported: PDF, DOC, DOCX
                </p>
              </div>
            ) : (
              /* Uploaded File Preview */
              <div className="space-y-6">
                {/* File Info */}
                <div className="bg-gray-900/30 rounded-lg p-4 border border-gray-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-[#00D2BE]" />
                      <div>
                        <h4 className="font-medium">{uploadedFile.name}</h4>
                        <p className="text-sm text-gray-400">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB •
                          Ready for AI analysis
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setUploadedFile(null);
                        setShowPreview(false);
                        setCandidateInfo({ name: "", email: "", phone: "" });
                      }}
                      className="text-gray-400 hover:text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* AI Extracted Info */}
                {showPreview && (
                  <div className="bg-gradient-to-r from-gray-900/50 to-black/30 rounded-lg p-6 border border-gray-800">
                    <div className="flex items-center gap-3 mb-4">
                      <Award className="h-6 w-6 text-[#00D2BE]" />
                      <h4 className="font-semibold">
                        AI-Extracted Information
                      </h4>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <User className="h-4 w-4 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-400">Name</div>
                          <div className="font-medium">
                            {candidateInfo.name}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-400">Email</div>
                          <div className="font-medium">
                            {candidateInfo.email}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-400">Phone</div>
                          <div className="font-medium">
                            {candidateInfo.phone}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />
                        <p className="text-sm text-green-300">
                          AI successfully extracted information from your CV.
                          Review and proceed.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Upload Progress */}
                {isUploading && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Uploading...</span>
                      <span className="text-sm text-[#00D2BE]">
                        {uploadProgress}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#00D2BE] to-[#00D2BE]/70 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setUploadedFile(null);
                      setShowPreview(false);
                      setCandidateInfo({ name: "", email: "", phone: "" });
                    }}
                    className="flex-1 border-gray-700 hover:border-gray-600"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleUpload}
                    disabled={isUploading}
                    className="flex-1 bg-gradient-to-r from-[#00D2BE] to-[#00D2BE]/80 hover:from-[#00D2BE]/90 hover:to-[#00D2BE]/70"
                  >
                    {isUploading ? (
                      <>
                        <LoadingSpinner
                          size="sm"
                          variant="primary"
                          className="mr-2"
                        />
                        Processing...
                      </>
                    ) : (
                      "Submit Application"
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Job Requirements (only show in upload view) */}
            {!showCVList && (
              <div className="mt-8">
                <h4 className="font-semibold mb-4">Job Requirements</h4>
                <ul className="space-y-2">
                  {job.description.split(". ").map(
                    (requirement, index) =>
                      requirement.trim() && (
                        <li key={index} className="flex items-start gap-2">
                          <div className="h-1.5 w-1.5 bg-[#00D2BE] rounded-full mt-2"></div>
                          <span className="text-sm text-gray-300">
                            {requirement.trim()}.
                          </span>
                        </li>
                      ),
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-800">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-yellow-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-300">
                  By submitting, you agree that our AI will analyze your CV and
                  match it with job requirements.
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Your data is secure and will only be used for recruitment
                  purposes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
