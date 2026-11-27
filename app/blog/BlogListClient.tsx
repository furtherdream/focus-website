'use client'

// 블로그 목록의 렌더링 담당 (클라이언트).
// 서버 쪽 page.tsx 가 모든 글을 읽어 props 로 넘기면,
// 여기서 현재 UI locale 에 맞는 글만 필터링해 보여준다.
// 글의 locale 은 frontmatter.locale (생략 시 'en') 기준.

import Link from 'next/link'
import type { BlogPost } from '../lib/blog'
import { useTranslation } from '../i18n/context'

export default function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const { locale } = useTranslation()

  const filtered = posts.filter(
    (p) => (p.frontmatter.locale ?? 'en') === locale,
  )

  // 페이지 상단 "More stats are on the way" 배너는 영어 글(stats-roadmap)을 가리키므로
  // 영어 locale 에서만 노출. 다른 언어 블로그에서는 자신의 언어 글이 쌓이면 별도 배너 가능.
  const showStatsRoadmapBanner = locale === 'en' && posts.some((p) => p.slug === 'stats-roadmap')

  const t = COPY[locale] ?? COPY.en

  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <p className="text-violet-600 font-semibold text-sm uppercase tracking-wider mb-3">{t.kicker}</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-8">
        {t.title}
      </h1>

      {showStatsRoadmapBanner && (
        <Link
          href="/blog/stats-roadmap"
          className="group block mb-12 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white px-5 py-4 hover:border-violet-300 transition-colors"
        >
          <div className="flex items-start gap-3">
            <span className="text-xl leading-none mt-0.5">🛠️</span>
            <div className="flex-1 text-sm leading-relaxed">
              <p className="font-semibold text-slate-900 mb-0.5">More stats are on the way</p>
              <p className="text-slate-600">
                Time-of-day focus patterns · per-goal completion · weekly reports · opt-in peer comparison — rolling out as data accumulates.
              </p>
              <span className="inline-flex items-center gap-1 text-violet-600 text-xs font-semibold mt-2 group-hover:gap-2 transition-all">
                See the honest roadmap →
              </span>
            </div>
          </div>
        </Link>
      )}

      {filtered.length === 0 ? (
        <p className="text-slate-500">{t.empty}</p>
      ) : (
        <ul className="space-y-10">
          {filtered.map((post) => (
            <li key={post.slug} className="border-b border-slate-100 pb-10 last:border-b-0">
              <Link href={`/blog/${post.slug}`} className="group">
                <time className="text-xs text-slate-400 font-medium">
                  {formatDate(post.frontmatter.date, locale)}
                </time>
                <h2 className="text-2xl font-bold text-slate-900 mt-2 group-hover:text-violet-600 transition-colors">
                  {post.frontmatter.title}
                </h2>
                <p className="text-slate-500 mt-3 leading-relaxed">
                  {post.frontmatter.description}
                </p>
                <span className="inline-flex items-center gap-1 text-violet-600 text-sm font-medium mt-4 group-hover:gap-2 transition-all">
                  {t.readMore}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-16 pt-8 border-t border-slate-100 text-center text-xs text-slate-400">
        <div className="flex justify-center gap-6 mb-3">
          <Link href="/pricing" className="hover:text-slate-600">{t.pricing}</Link>
          <Link href="/terms" className="hover:text-slate-600">{t.terms}</Link>
          <Link href="/privacy" className="hover:text-slate-600">{t.privacy}</Link>
        </div>
        <p>© 2026 Flowdive</p>
      </div>
    </section>
  )
}

// ── 최소 UI 번역 ────────────────────────────────────────────
// 블로그 글 자체는 MDX 파일, 이 테이블은 블로그 목록 페이지 UI 전용.
const COPY: Record<string, {
  kicker: string
  title: string
  empty: string
  readMore: string
  pricing: string
  terms: string
  privacy: string
}> = {
  ko: {
    kicker: '블로그',
    title: '몰입 속으로 더 깊이',
    empty: '아직 글이 없어요.',
    readMore: '더 읽기 →',
    pricing: '가격',
    terms: '이용약관',
    privacy: '개인정보',
  },
  en: {
    kicker: 'Blog',
    title: 'Dive deeper into focus',
    empty: 'No posts yet.',
    readMore: 'Read more →',
    pricing: 'Pricing',
    terms: 'Terms',
    privacy: 'Privacy',
  },
  ja: {
    kicker: 'ブログ',
    title: 'もっと深く集中へ',
    empty: 'まだ記事がありません。',
    readMore: '続きを読む →',
    pricing: '料金',
    terms: '利用規約',
    privacy: 'プライバシー',
  },
  'zh-CN': {
    kicker: '博客',
    title: '更深入地专注',
    empty: '暂无文章。',
    readMore: '阅读更多 →',
    pricing: '价格',
    terms: '条款',
    privacy: '隐私',
  },
  es: {
    kicker: 'Blog',
    title: 'Sumérgete más en el foco',
    empty: 'Aún no hay publicaciones.',
    readMore: 'Leer más →',
    pricing: 'Precios',
    terms: 'Términos',
    privacy: 'Privacidad',
  },
  de: {
    kicker: 'Blog',
    title: 'Tiefer in den Fokus eintauchen',
    empty: 'Noch keine Beiträge.',
    readMore: 'Weiterlesen →',
    pricing: 'Preise',
    terms: 'AGB',
    privacy: 'Datenschutz',
  },
}

function formatDate(iso: string, locale: string): string {
  const tag =
    locale === 'ko' ? 'ko-KR'
      : locale === 'ja' ? 'ja-JP'
      : locale === 'zh-CN' ? 'zh-CN'
      : locale === 'es' ? 'es-ES'
      : locale === 'de' ? 'de-DE'
      : 'en-US'
  try {
    return new Date(iso).toLocaleDateString(tag, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return iso
  }
}
