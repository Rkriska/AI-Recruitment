"use client";

import { useState } from "react";
import { X, Plus, Wand2 } from "lucide-react";
import Modal from "@/components/UI/Modal";
import Button from "@/components/UI/Button";
import Input from "@/components/UI/Input";
import { jobsApi } from "@/lib/api";

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (job: any) => void;
}

export default function CreateJobModal({
  isOpen,
  onClose,
  onSuccess,
}: CreateJobModalProps) {
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const response = await jobsApi.createJob(formData);

      if (response.data) {
        // Panggil onSuccess callback untuk refresh job list di dashboard
        onSuccess?.(response.data);
        resetForm();
        onClose();
      } else {
        throw new Error(response.message || "Failed to create job");
      }
    } catch (error) {
      console.error("Failed to create job:", error);
      alert("Failed to create job. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSkills = async () => {
    if (!formData.description.trim()) {
      alert("Please enter a job description first");
      return;
    }

    setGenerating(true);
    try {
      // Simulate AI skill generation
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const generatedSkills = [
        "React",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "REST API",
      ];

      setSkills((prev) => [...new Set([...prev, ...generatedSkills])]);
    } catch (error) {
      console.error("Failed to generate skills:", error);
    } finally {
      setGenerating(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills((prev) => [...prev, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  const resetForm = () => {
    setFormData({ title: "", description: "" });
    setSkills([]);
    setNewSkill("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create New Job"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Job Title *
          </label>
          <Input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title: e.target.value }))
            }
            placeholder="e.g., Senior Frontend Developer"
            className="w-full bg-gray-900/50 border-gray-700 focus:border-[#00D2BE]"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Job Description *
          </label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, description: e.target.value }))
            }
            placeholder="Describe the role, responsibilities, and requirements..."
            className="w-full h-40 px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg focus:border-[#00D2BE] focus:ring-1 focus:ring-[#00D2BE] text-white placeholder-gray-500 resize-none transition-colors"
            required
          />
          <div className="mt-2 flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleGenerateSkills}
              disabled={generating}
              className="text-sm"
            >
              <Wand2
                className={`h-4 w-4 mr-2 ${generating ? "animate-spin" : ""}`}
              />
              {generating ? "Generating..." : "AI Generate Skills"}
            </Button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-gray-300">
              Required Skills
            </label>
            <span className="text-xs text-gray-500">{skills.length}/10</span>
          </div>

          <div className="flex gap-2 mb-3">
            <Input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill (e.g., React, Python)"
              className="flex-1 bg-gray-900/50 border-gray-700 focus:border-[#00D2BE]"
              onKeyPress={(e) =>
                e.key === "Enter" && (e.preventDefault(), addSkill())
              }
            />
            <Button
              type="button"
              onClick={addSkill}
              variant="outline"
              className="border-gray-700 hover:border-[#00D2BE]"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-1 px-3 py-1.5 bg-gray-800/50 rounded-lg border border-gray-700"
              >
                <span className="text-sm">{skill}</span>
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="ml-1 p-0.5 hover:bg-gray-700 rounded"
                >
                  <X className="h-3 w-3 text-gray-400" />
                </button>
              </div>
            ))}
            {skills.length === 0 && (
              <div className="text-sm text-gray-500 italic">
                No skills added yet. Add manually or use AI generation.
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-800">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="border-gray-700 hover:border-gray-600"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="bg-gradient-to-r from-[#00D2BE] to-[#00D2BE]/80 hover:from-[#00D2BE]/90 hover:to-[#00D2BE]/70 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Job"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
