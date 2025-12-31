import Link from 'next/link'
import { User, Briefcase, Sparkles, Calendar, MessageSquare } from 'lucide-react'

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-gradient-to-br from-blue-50/30 via-white to-indigo-50/20 overflow-hidden">
      {/* Subtle gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-4000" />

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between p-6 max-w-7xl mx-auto w-full">
        <Link href="/" className="text-xl font-semibold text-black">
          Makr AI
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/about" className="text-sm text-gray-600 hover:text-black transition-colors">
            About
          </Link>
          <Link href="/demo" className="text-sm px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors">
            Schedule Demo
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-8">
        <div className="text-center space-y-12 max-w-6xl mx-auto">
          <div className="space-y-6">
            <h1 className="text-8xl font-semibold tracking-tight text-black">
              Makr AI
            </h1>
            <p className="text-xl text-gray-600 font-normal max-w-2xl mx-auto">
              Intelligent matcher that connects talent with opportunity
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/seeker/signup"
              className="group px-12 py-16 bg-white/10 backdrop-blur-2xl border border-white/20 text-black rounded-3xl font-medium hover:bg-white/20 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex flex-col items-center justify-center min-w-[280px]"
            >
              <User className="w-12 h-12 mb-4 stroke-[1.5]" />
              <span className="text-xl">I'm a Job Seeker</span>
              <span className="text-sm text-gray-600 mt-2">Upload resume and get matched</span>

            </Link>
            <Link
              href="/recruiter/signup"
              className="group px-12 py-16 bg-white/10 backdrop-blur-2xl border border-white/20 text-black rounded-3xl font-medium hover:bg-white/20 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex flex-col items-center justify-center min-w-[280px]"
            >
              <Briefcase className="w-12 h-12 mb-4 stroke-[1.5]" />
              <span className="text-xl">I'm a Recruiter</span>
              <span className="text-sm text-gray-600 mt-2">Discover top talent</span>
            </Link>
          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative p-8 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 hover:bg-white/20 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
              <h3 className="font-medium text-black mb-2">Smart Matching</h3>
              <p className="text-sm text-gray-600 leading-relaxed">AI-powered algorithm connects the right talent with the right opportunities</p>
              <Sparkles className="absolute bottom-4 right-4 w-6 h-6 stroke-[1.5] opacity-40" />
            </div>
            <div className="relative p-8 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 hover:bg-white/20 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
              <h3 className="font-medium text-black mb-2">Auto Scheduling</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Seamless interview coordination that works with everyone's calendar</p>
              <Calendar className="absolute bottom-4 right-4 w-6 h-6 stroke-[1.5] opacity-40" />
            </div>
            <div className="relative p-8 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 hover:bg-white/20 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
              <h3 className="font-medium text-black mb-2">Unified Communication</h3>
              <p className="text-sm text-gray-600 leading-relaxed">In-app messaging with email notifications keeps everyone connected</p>
              <MessageSquare className="absolute bottom-4 right-4 w-6 h-6 stroke-[1.5] opacity-40" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
