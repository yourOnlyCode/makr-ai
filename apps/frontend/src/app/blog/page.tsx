import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-indigo-50/20">
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <Link href="/" className="text-xl font-semibold text-black">
          Makr AI
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-semibold mb-4">Blog</h1>
        <p className="text-gray-600 mb-12">Insights on AI-powered recruitment</p>

        <div className="space-y-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block p-8 bg-white/60 backdrop-blur-xl border border-gray-200 rounded-2xl hover:bg-white/80 transition-all shadow-lg hover:shadow-xl"
            >
              <time className="text-sm text-gray-500">{post.date}</time>
              <h2 className="text-2xl font-semibold mt-2 mb-3">{post.title}</h2>
              <p className="text-gray-600">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
