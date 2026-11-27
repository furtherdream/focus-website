// 블로그 목록 — 모든 글을 서버에서 수집하고,
// 실제 렌더링/필터링은 <BlogListClient> 가 현재 UI locale 기준으로 담당.
// 글의 frontmatter.locale 과 일치하는 것만 노출.

import Link from 'next/link'
import { listBlogPosts } from '../lib/blog'
import BlogListClient from './BlogListClient'

export const metadata = {
  title: 'Blog',
  description: 'Flowdive blog — focus, deep work, and engineering attention.',
  alternates: { canonical: 'https://flowdive.app/blog' },
}

export default function BlogIndex() {
  const posts = listBlogPosts()

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <img src="/icon.png" alt="" width={24} height={24} className="rounded" />
            <span>Flowdive</span>
          </Link>
        </div>
      </header>

      <BlogListClient posts={posts} />
    </main>
  )
}
