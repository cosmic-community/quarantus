'use client'

import { useState } from 'react'
import type { Faq } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FaqAccordionProps {
  faqs: Faq[]
}

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  if (!faqs || faqs.length === 0) {
    return <p className="text-center text-gray-500">No FAQs available.</p>
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {faqs.map((faq) => {
        const question = getMetafieldValue(faq.metadata?.question) || faq.title
        const answer = getMetafieldValue(faq.metadata?.answer)
        const isOpen = openId === faq.id

        return (
          <div
            key={faq.id}
            className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
          >
            <button
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
            >
              <span className="font-semibold text-gray-900">{question}</span>
              <svg
                className={`h-5 w-5 flex-shrink-0 text-brand-500 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {isOpen && answer && (
              <div className="border-t border-gray-100 px-6 py-4 text-sm leading-relaxed text-gray-600">
                {answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}