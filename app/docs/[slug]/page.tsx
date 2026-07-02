// app/docs/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDocumentationPage, getMetafieldValue } from '@/lib/cosmic'

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = await getDocumentationPage(slug)

  if (!page) {
    notFound()
  }

  const title = getMetafieldValue(page.metadata?.title) || page.title
  const category = getMetafieldValue(page.metadata?.category)
  const content = getMetafieldValue(page.metadata?.content)

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/docs"
        className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to docs
      </Link>

      {category && (
        <span className="mt-6 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
          {category}
        </span>
      )}

      <h1 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
        {title}
      </h1>

      {content && (
        <article
          className="prose prose-brand mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}
    </div>
  )
}