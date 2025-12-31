'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { User, Users } from 'lucide-react'
import GradientOrbs from '@/components/GradientOrbs'
import PageContainer from '@/components/PageContainer'
import GlassCard from '@/components/GlassCard'

export default function RecruiterSignup() {
  const router = useRouter()
  const [step, setStep] = useState<'type' | 'form'>('type')
  const [accountType, setAccountType] = useState<'individual' | 'team'>('individual')
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    companyName: '',
    teamName: '',
  })

  const handleTypeSelect = (type: 'individual' | 'team') => {
    setAccountType(type)
    setStep('form')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      router.push('/recruiter/dashboard')
    }, 1000)
  }

  return (
    <PageContainer>
      <GradientOrbs />
      <div className="relative z-10 max-w-2xl w-full">
        <Link href="/" className="text-xl font-semibold text-black dark:text-white mb-8 block">
          ← Makr AI
        </Link>

        {step === 'type' ? (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-4xl font-semibold mb-2 text-black dark:text-white">Choose Your Account Type</h1>
              <p className="text-gray-600 dark:text-gray-400">Select how you'll be using Makr AI</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => handleTypeSelect('individual')}
                className="p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border-2 border-gray-200 dark:border-white/10 rounded-2xl hover:border-black dark:hover:border-white/30 hover:bg-white/80 dark:hover:bg-white/10 transition-all shadow-lg text-left group"
              >
                <User className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform text-black dark:text-white" />
                <h2 className="text-2xl font-semibold mb-2 text-black dark:text-white">Individual</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Perfect for independent recruiters and small agencies</p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• Single user account</li>
                  <li>• Quick setup</li>
                  <li>• Full platform access</li>
                </ul>
              </button>

              <button
                onClick={() => handleTypeSelect('team')}
                className="p-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl border-2 border-gray-200 dark:border-white/10 rounded-2xl hover:border-black dark:hover:border-white/30 hover:bg-white/80 dark:hover:bg-white/10 transition-all shadow-lg text-left group"
              >
                <Users className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform text-black dark:text-white" />
                <h2 className="text-2xl font-semibold mb-2 text-black dark:text-white">Team / Enterprise</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">For companies with multiple recruiters</p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• Shared candidate pool</li>
                  <li>• Team collaboration</li>
                  <li>• Role-based permissions</li>
                  <li>• Auto-join by email domain</li>
                </ul>
              </button>
            </div>
          </div>
        ) : (
          <GlassCard>
            <button
              onClick={() => setStep('type')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-4"
            >
              ← Change account type
            </button>

            <h1 className="text-3xl font-semibold mb-2 text-black dark:text-white">
              {accountType === 'team' ? 'Create Your Team' : 'Create Your Account'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {accountType === 'team' 
                ? 'Set up your team workspace' 
                : 'Start finding top talent today'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-black dark:text-white">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                  placeholder="Jane Smith"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-black dark:text-white">Work Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                  placeholder="jane@company.com"
                />
                {accountType === 'team' && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Team members with the same email domain can auto-join
                  </p>
                )}
              </div>

              {accountType === 'team' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-black dark:text-white">Company Name</label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                      placeholder="Acme Corp"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-black dark:text-white">Team Name</label>
                    <input
                      type="text"
                      required
                      value={formData.teamName}
                      onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                      placeholder="Talent Acquisition Team"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium mb-2 text-black dark:text-white">Password</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg focus:ring-2 focus:ring-black dark:focus:ring-white focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 disabled:bg-gray-400 transition-colors font-medium"
              >
                {loading ? 'Creating Account...' : 'Continue'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{' '}
              <Link href="/recruiter/login" className="text-black dark:text-white font-medium hover:underline">
                Sign in
              </Link>
            </div>
          </GlassCard>
        )}
      </div>
    </PageContainer>
  )
}
