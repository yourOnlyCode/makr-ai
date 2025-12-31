import Link from 'next/link'
import { User, Briefcase, Sparkles, Calendar, MessageSquare } from 'lucide-react'
import GradientOrbs from '@/components/GradientOrbs'
import ThemeToggle from '@/components/ThemeToggle'

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-gradient-to-br from-blue-50/30 via-white to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950/20 overflow-hidden transition-colors">
      <GradientOrbs />

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between p-6 max-w-7xl mx-auto w-full">
        <Link href="/" className="text-xl font-semibold text-black dark:text-white">
          Makr AI
        </Link>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
            About
          </Link>
          <Link href="/demo" className="text-sm px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
            Schedule Demo
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-8">
        <div className="text-center space-y-12 max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="relative inline-block">
              <h1 className="text-8xl font-semibold tracking-tight text-black dark:text-white">
                Makr AI
              </h1>
              <span className="absolute top-0 -right-12 text-sm font-medium bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
                beta
              </span>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-400 font-normal max-w-2xl mx-auto">
              cut through the noise <b>/</b> make your mark with one click
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/seeker/signup"
              className="group px-12 py-16 bg-white/10 dark:bg-white/5 backdrop-blur-2xl border border-white/20 dark:border-white/10 text-black dark:text-white rounded-3xl font-medium hover:bg-white/20 dark:hover:bg-white/10 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex flex-col items-center justify-center min-w-[280px]"
            >
              <User className="w-12 h-12 mb-4 stroke-[1.5]" />
              <span className="text-xl">I'm a Job Seeker</span>
              <span className="text-sm text-gray-600 dark:text-gray-400 mt-2">Find your next opportunity</span>
            </Link>
            <Link
              href="/recruiter/signup"
              className="group px-12 py-16 bg-white/10 dark:bg-white/5 backdrop-blur-2xl border border-white/20 dark:border-white/10 text-black dark:text-white rounded-3xl font-medium hover:bg-white/20 dark:hover:bg-white/10 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex flex-col items-center justify-center min-w-[280px]"
            >
              <Briefcase className="w-12 h-12 mb-4 stroke-[1.5]" />
              <span className="text-xl">I'm a Recruiter</span>
              <span className="text-sm text-gray-600 dark:text-gray-400 mt-2">Discover top talent in one click</span>
            </Link>
          </div>

          <div className="mt-24">
            <p className="text-md text-gray-500 dark:text-gray-400 mb-6 tracking-wider">your end to end career liaison</p>
            <p className="text-md text-gray-500 dark:text-gray-400 mb-6 tracking-wider">simply create an account and get matched, no applications necessary</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative p-8 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-2xl border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/10 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                <h3 className="font-medium text-black dark:text-white mb-2">Smart Matching</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">AI-powered algorithm connects the right talent with the right opportunities</p>
                <Sparkles className="absolute bottom-4 right-4 w-6 h-6 stroke-[1.5] opacity-40" />
              </div>
              <div className="relative p-8 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-2xl border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/10 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                <h3 className="font-medium text-black dark:text-white mb-2">Auto Scheduling</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Seamless interview coordination that works with everyone's calendar</p>
                <Calendar className="absolute bottom-4 right-4 w-6 h-6 stroke-[1.5] opacity-40" />
              </div>
              <div className="relative p-8 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-2xl border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/10 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                <h3 className="font-medium text-black dark:text-white mb-2">Unified Communication</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">In-app messaging with email notifications keeps everyone connected</p>
                <MessageSquare className="absolute bottom-4 right-4 w-6 h-6 stroke-[1.5] opacity-40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
