'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, FileText, Loader2 } from 'lucide-react'
import GradientOrbs from '@/components/GradientOrbs'
import PageContainer from '@/components/PageContainer'
import GlassCard from '@/components/GlassCard'

export default function SeekerOnboarding() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [parsed, setParsed] = useState<any>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('http://localhost:3001/resumes/upload', {
        method: 'POST',
        body: formData,
      })
      const result = await response.json()
      setParsed(result.data)
      
      setTimeout(() => {
        router.push('/seeker/dashboard')
      }, 1500)
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <PageContainer>
      <GradientOrbs />
      <div className="relative z-10 max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-semibold mb-2 text-black dark:text-white">Upload Your Resume</h1>
          <p className="text-gray-600 dark:text-gray-400">We'll automatically fill out your profile to save you time</p>
        </div>

        <GlassCard>
          {!parsed ? (
            <>
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-12 text-center hover:border-gray-400 dark:hover:border-gray-500 transition-colors">
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400 dark:text-gray-500" />
                <label className="cursor-pointer">
                  <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
                    Click to upload your resume
                  </span>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">PDF or TXT format</p>
                  <input
                    type="file"
                    accept=".pdf,.txt"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {file && (
                <div className="mt-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <FileText className="w-4 h-4" />
                    {file.name}
                  </div>
                  <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className="w-full px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 disabled:bg-gray-400 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Parsing Resume...
                      </>
                    ) : (
                      'Continue'
                    )}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold mb-2 text-black dark:text-white">Resume Uploaded!</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">We've extracted your information</p>
              <div className="text-left bg-gray-50 dark:bg-gray-900 rounded-lg p-4 space-y-2 text-sm">
                <p className="text-gray-900 dark:text-gray-100"><strong>Name:</strong> {parsed.name}</p>
                {parsed.email && <p className="text-gray-900 dark:text-gray-100"><strong>Email:</strong> {parsed.email}</p>}
                {parsed.skills.length > 0 && (
                  <p className="text-gray-900 dark:text-gray-100"><strong>Skills Found:</strong> {parsed.skills.join(', ')}</p>
                )}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">Redirecting to your dashboard...</p>
            </div>
          )}
        </GlassCard>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          You can skip this and add details manually later
        </p>
      </div>
    </PageContainer>
  )
}
