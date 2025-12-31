import { ReactNode } from 'react'

export default function PageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-indigo-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-blue-950/20 flex items-center justify-center p-8 overflow-hidden transition-colors">
      {children}
    </div>
  )
}
