'use client'

import { useState } from 'react'
import { Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react'
import GradientOrbs from '@/components/GradientOrbs'

export default function SeekerDashboard() {
  const [profile, setProfile] = useState({
    fullName: 'John Doe',
    email: 'john@example.com',
    skills: ['JavaScript', 'React', 'Node.js'],
    experienceLevel: 'Mid',
    location: 'San Francisco, CA',
    interests: [],
    hobbies: [],
    bio: '',
  })

  const requiredFields = ['skills', 'experienceLevel', 'location']
  const optionalFields = ['interests', 'hobbies', 'bio']
  
  const isFieldComplete = (field: string) => {
    const value = profile[field as keyof typeof profile]
    return Array.isArray(value) ? value.length > 0 : !!value
  }

  const requiredComplete = requiredFields.every(isFieldComplete)
  const completionPercentage = Math.round(
    (requiredFields.filter(isFieldComplete).length / requiredFields.length) * 100
  )

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-indigo-50/20 p-8 overflow-hidden">
      <GradientOrbs />
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-semibold">Welcome, {profile.fullName}!</h1>
            <p className="text-gray-600 mt-2">Complete your profile to start matching</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-semibold">{completionPercentage}%</div>
            <div className="text-sm text-gray-600">Profile Complete</div>
          </div>
        </div>

        {/* Start My Search Button */}
        <div className="bg-white/60 backdrop-blur-xl border border-gray-200 rounded-2xl p-8 shadow-lg mb-8">
          {requiredComplete ? (
            <div className="text-center">
              <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">You're Ready to Go Live!</h2>
              <p className="text-gray-600 mb-6">Your profile is complete and ready to be matched with opportunities</p>
              <button className="px-8 py-4 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-lg flex items-center gap-2 mx-auto">
                <Sparkles className="w-5 h-5" />
                Start My Search
              </button>
            </div>
          ) : (
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Complete Your Profile</h2>
              <p className="text-gray-600 mb-6">Fill in the required fields below to start your search</p>
              <button disabled className="px-8 py-4 bg-gray-300 text-gray-500 rounded-lg font-medium text-lg cursor-not-allowed">
                Complete Profile First
              </button>
            </div>
          )}
        </div>

        {/* Profile Sections */}
        <div className="space-y-6">
          {/* Required Fields */}
          <div className="bg-white/60 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Required Information</h3>
            <div className="space-y-4">
              {requiredFields.map((field) => (
                <div key={field} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    {isFieldComplete(field) ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-amber-500" />
                    )}
                    <span className="font-medium capitalize">{field.replace(/([A-Z])/g, ' $1')}</span>
                  </div>
                  <button className="text-sm text-black hover:underline">
                    {isFieldComplete(field) ? 'Edit' : 'Add'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Optional Fields */}
          <div className="bg-white/60 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold">Optional Information</h3>
                <p className="text-sm text-gray-600 mt-1">
                  <Sparkles className="w-4 h-4 inline mr-1" />
                  Adding these can significantly improve your match quality
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {optionalFields.map((field) => (
                <div key={field} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    {isFieldComplete(field) ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                    )}
                    <span className="font-medium capitalize">{field}</span>
                  </div>
                  <button className="text-sm text-black hover:underline">
                    {isFieldComplete(field) ? 'Edit' : 'Add'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
