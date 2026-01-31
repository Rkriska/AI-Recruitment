'use client'

import { useState, useCallback } from 'react'
import { 
  Upload, 
  FileText, 
  X, 
  Loader2,
  CheckCircle,
  Zap,
  Target,
  BarChart3,
  Clock,
  Sparkles,
  ChevronRight
} from 'lucide-react'
import Card from '@/components/UI/Card'
import Button from '@/components/UI/Button'

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleFile = useCallback((selectedFile: File) => {
    if (selectedFile.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB')
      return
    }
    setFile(selectedFile)
  }, [])

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [handleFile])

  const simulateUpload = () => {
    if (!file) return
    
    setIsUploading(true)
    
    setTimeout(() => {
      setIsUploading(false)
      setIsAnalyzing(true)
      
      setTimeout(() => {
        setIsAnalyzing(false)
        setAnalysisComplete(true)
      }, 2000)
    }, 1500)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Upload CV</h1>
          <p className="text-gray-400 mt-2">
            AI-powered analysis with F1 pit-stop speed
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="text-amber-400 animate-pulse" size={20} />
          <span className="text-amber-400 text-sm font-bold">AI ACTIVE</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-c