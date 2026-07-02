import Link from 'next/link'
import { getDocumentationPages, getMetafieldValue } from '@/lib/cosmic'
import type { DocumentationPage } from '@/types'

export const metadata = {
  title: 'Documentation — Quarantus',
  description: 'Learn how to get the most out of Quarantus with our documentation.',
}

export default async function DocsPage() {
  const pages = await getDocumentationPages()

  // Group by category
  const grouped: Record<string, DocumentationPage[]> = {}
  for (const page of pages) {
    const category = getMetafieldValue(page.metadata?.category) || 'General'
    const list = grouped[category]
    if (list) {
      list.push(page)
    } else {
      grouped[category] = [page]
    }
  }

  const categories = Object.keys(grouped)

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          <span className="gradient-text">Documentation</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Everything you need to know to get started with Quarantus.
        </p>
      </div>

      {pages.length > 0 ? (
        <div className="mx-auto mt-14 max-w-3xl space-y-10">
          {categories.map((category) => {
            const items = grouped[category]
            if (!items || items.length === 0) return null
            return (
              <div key={category}>
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-600">
                  {category}
                </h2>
                <div className="space-y-2">
                  {items.map((page) => {
                    const title = getMetafieldValue(page.metadata?.title) || page.title
                    return (
                      <Link
                        key={page.id}
                        href={`/docs/${page.slug}`}
                        className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-6 py-4 shadow-sm transition-all hover:border-brand-200 hover:shadow-md"
                      >
                        <span className="font-medium text-gray-900">{title}</span>
                        <svg
                          className="h-5 w-5 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <p className="mt-14 text-center text-gray-500">No documentation available yet.</p>
      )}
    </div>
  )
}