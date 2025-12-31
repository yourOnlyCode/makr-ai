'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Sparkles, Mail, Calendar } from 'lucide-react'
import GradientOrbs from '@/components/GradientOrbs'
import PageContainer from '@/components/PageContainer'
import GlassCard from '@/components/GlassCard'

export default function DemoPage() {
  const [step, setStep] = useState<'choice' | 'ai' | 'manual'>('choice')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    availability: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageContainer>
      <GradientOrbs />
      
      <div className="relative z-10 max-w-3xl w-full">
        <Link href="/" className="text-xl font-semibold text-black dark:text-white mb-8 block">
          ← Makr AI
        </Link>

        {step === 'choice' && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-4xl font-semibold mb-2 text-black dark:text-white">Schedule Your Demo</h1>
              <p className="text-gray-600 dark:text-gray-400">Choose how you'd like to schedule</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => setStep('ai')}
                className="p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border-2 border-gray-200 dark:border-white/10 rounded-2xl hover:border-black dark:hover:border-white/30 hover:bg-white/80 dark:hover:bg-white/10 transition-all shadow-lg text-left group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-10 h-10 group-hover:scale-110 transition-transform text-black dark:text-white" />
                  <Calendar className="w-10 h-10 group-hover:scale-110 transition-transform text-black dark:text-white" />
                </div>
                <h2 className="text-2xl font-semibold mb-2 text-black dark:text-white">AI Scheduling</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Let our AI find the perfect time for both of us</p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• Instant calendar sync</li>
                  <li>• Automatic time zone detection</li>
                  <li>• Smart conflict resolution</li>
                </ul>
              </button>

              <button
                onClick={() => setStep('manual')}
                className="p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border-2 border-gray-200 dark:border-white/10 rounded-2xl hover:border-black dark:hover:border-white/30 hover:bg-white/80 dark:hover:bg-white/10 transition-all shadow-lg text-left group"
              >
                <Mail className="w-10 h-10 mb-4 group-hover:scale-110 transition-transform text-black dark:text-white" />
                <h2 className="text-2xl font-semibold mb-2 text-black dark:text-white">Send Availability</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Share your preferred times and we'll reach out</p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• Quick form submission</li>
                  <li>• Flexible scheduling</li>
                  <li>• Personal touch</li>
                </ul>
              </button>
            </div>
          </div>
        )}

        {step === 'ai' && (
          <GlassCard>
            <button
              onClick={() => setStep('choice')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-4"
            >
              ← Back
            </button>

            <div className="text-center">
              <Sparkles className="w-16 h-16 mx-auto mb-4 text-black dark:text-white" />
              <h1 className="text-3xl font-semibold mb-2 text-black dark:text-white">AI Scheduling</h1>
              <p className="text-gray-600 dark:text-gray-400 mb-8">Connect your calendar to find the perfect time</p>

              <div className="space-y-4">
                <button className="w-full px-6 py-4 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:border-black dark:hover:border-white transition-colors flex items-center justify-center gap-3 font-medium text-black dark:text-white">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
                  </svg>
                  Continue with Google Calendar
                </button>

                <button className="w-full px-6 py-4 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:border-black dark:hover:border-white transition-colors flex items-center justify-center gap-3 font-medium text-black dark:text-white">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
                  </svg>
                  Continue with Outlook Calendar
                </button>
              </div>

              <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg text-left">
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Smart Scheduling Rules:</p>
                <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                  <li>• Only schedules during business hours (9am - 5pm)</li>
                  <li>• Ensures 1 hour buffer before/after meetings</li>
                  <li>• Respects your time zone preferences</li>
                  <li>• Avoids back-to-back scheduling</li>
                </ul>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
                We'll only access your availability, not your event details
              </p>
            </div>
          </GlassCard>
        )}

        {step === 'manual' && !submitted && (
          <GlassCard>
            <button
              onClick={() => setStep('choice')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-4"
            >
              ← Back
            </button>

            <h1 className="text-3xl font-semibold mb-2 text-black dark:text-white">Share Your Availability</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Tell us when works best for you</p>

            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-black dark:text-white">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-black dark:text-white">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-black dark:text-white">Company (Optional)</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                  placeholder="Acme Corp"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-black dark:text-white">Your Availability</label>
                <textarea
                  required
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent h-32 resize-none"
                  placeholder="e.g., Monday-Wednesday 2-4pm EST, or any time Thursday"
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors font-medium"
              >
                Submit Availability
              </button>
            </form>
          </GlassCard>
        )}

        {step === 'manual' && submitted && (
          <GlassCard className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-semibold mb-2 text-black dark:text-white">Thank You!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              We've received your availability. Our team will reach out within 24 hours to confirm your demo.
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors font-medium"
            >
              Back to Home
            </Link>
          </GlassCard>
        )}
      </div>
    </PageContainer>
  )
}
