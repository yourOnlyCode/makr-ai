import Link from 'next/link'
import { getPostBySlug, getAllPosts } from '@/lib/blog'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  
  if (!post) {
    return {}
  }

  return {
    title: `${post.title} | Makr AI Blog`,
    description: post.excerpt,
  }
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-indigo-50/20">
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <Link href="/" className="text-xl font-semibold text-black">
          Makr AI
        </Link>
        <Link href="/blog" className="text-sm text-gray-600 hover:text-black transition-colors">
          ← Back to Blog
        </Link>
      </nav>

      <article className="max-w-3xl mx-auto px-6 py-12">
        <time className="text-sm text-gray-500">{post.date}</time>
        <h1 className="text-5xl font-semibold mt-2 mb-6">{post.title}</h1>
        
        <div className="prose prose-lg max-w-none">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </article>
    </div>
  )
}
