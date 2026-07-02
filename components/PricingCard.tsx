import Link from 'next/link'
import type { PricingTier } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PricingCardProps {
  tier: PricingTier
}

export default function PricingCard({ tier }: PricingCardProps) {
  const planName = getMetafieldValue(tier.metadata?.plan_name) || tier.title
  const price = getMetafieldValue(tier.metadata?.price)
  const period = getMetafieldValue(tier.metadata?.billing_period)
  const description = getMetafieldValue(tier.metadata?.description)
  const ctaText = getMetafieldValue(tier.metadata?.cta_text) || 'Get Started'
  const highlighted = tier.metadata?.highlighted === true
  const features = tier.metadata?.included_features

  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 shadow-sm transition-all ${
        highlighted
          ? 'border-brand-500 bg-white shadow-xl ring-2 ring-brand-500'
          : 'border-gray-100 bg-white hover:shadow-lg'
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}

      <h3 className="text-xl font-bold text-gray-900">{planName}</h3>
      {description && <p className="mt-2 text-sm text-gray-500">{description}</p>}

      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-gray-900">{price}</span>
        {period && <span className="text-sm text-gray-500">/{period}</span>}
      </div>

      {features && features.length > 0 && (
        <ul className="mt-6 flex-1 space-y-3">
          {features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <svg
                className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {getMetafieldValue(f)}
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/docs"
        className={`mt-8 rounded-lg px-4 py-3 text-center text-sm font-semibold transition-colors ${
          highlighted
            ? 'bg-brand-600 text-white hover:bg-brand-700'
            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
        }`}
      >
        {ctaText}
      </Link>
    </div>
  )
}