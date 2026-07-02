import type { Feature } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FeatureCardProps {
  feature: Feature
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  const name = getMetafieldValue(feature.metadata?.name) || feature.title
  const description = getMetafieldValue(feature.metadata?.description)
  const icon = getMetafieldValue(feature.metadata?.icon)
  const image = feature.metadata?.image

  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      {image && image.imgix_url ? (
        <div className="mb-4 overflow-hidden rounded-xl">
          <img
            src={`${image.imgix_url}?w=600&h=360&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={180}
            className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : icon ? (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl">
          {icon}
        </div>
      ) : (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl">
          ⚡
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
      )}
    </div>
  )
}