'use client'

import { useState } from 'react'
import { Upload, FileText, CheckCircle, XCircle } from 'lucide-react'
import GradientOrbs from '@/components/GradientOrbs'

export default function ResumeUpload() {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [results, setResults] = useState<any[]>([])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
      setResults([])
    }
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    const formData = new FormData()
    
    if (files.length === 1) {
      formData.append('file', files[0])
      try {
        const response = await fetch('http://localhost:3001/resumes/upload', {
          method: 'POST',
          body: formData,
        })
        const data = await response.json()
        setResults([{ filename: files[0].name, ...data }])
      } catch (error) {
        console.error('Upload failed:', error)
      }
    } else {
      files.forEach(file => formData.append('files', file))
      try {
        const response = await fetch('http://localhost:3001/resumes/upload-bulk', {
          method: 'POST',
          body: formData,
        })
        const data = await response.json()
        setResults(data.results)
      } catch (error) {
        console.error('Upload failed:', error)
      }
    }
    
    setUploading(false)
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-indigo-50/20 p-8 overflow-hidden">
      <GradientOrbs />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-semibold mb-2">Upload Resumes</h1>
        <p className="text-gray-600 mb-8">Import candidate resumes to start matching</p>

        <div className="bg-white/60 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 shadow-lg">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-gray-400 transition-colors">
            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <label className="cursor-pointer">
              <span className="text-lg font-medium text-gray-700">
                Click to upload or drag and drop
              </span>
              <p className="text-sm text-gray-500 mt-2">PDF or TXT files (max 50 files)</p>
              <input
                type="file"
                multiple
                accept=".pdf,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {files.length > 0 && (
            <div className="mt-6">
              <h3 className="font-medium mb-3">{files.length} file(s) selected</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {files.map((file, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                    <FileText className="w-4 h-4" />
                    {file.name}
                  </div>
                ))}
              </div>
              <button
                onClick={handleUpload}
                disabled={uploading}
                className="mt-4 w-full px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400 transition-colors"
              >
                {uploading ? 'Processing...' : 'Upload & Parse'}
              </button>
            </div>
          )}
        </div>

        {results.length > 0 && (
          <div className="mt-8 space-y-4">
            <h2 className="text-2xl font-semibold">Parsed Results</h2>
            {results.map((result, idx) => (
              <div
                key={idx}
                className="bg-white/60 backdrop-blur-xl border border-gray-200 rounded-xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    {result.success ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                    <span className="font-medium">{result.filename}</span>
                  </div>
                </div>
                {result.success && result.data && (
                  <div className="space-y-2 text-sm">
                    <p><strong>Name:</strong> {result.data.name}</p>
                    {result.data.email && <p><strong>Email:</strong> {result.data.email}</p>}
                    {result.data.phone && <p><strong>Phone:</strong> {result.data.phone}</p>}
                    {result.data.skills.length > 0 && (
                      <p><strong>Skills:</strong> {result.data.skills.join(', ')}</p>
                    )}
                  </div>
                )}
                {!result.success && (
                  <p className="text-sm text-red-600">{result.error}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
