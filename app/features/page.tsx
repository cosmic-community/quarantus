import { getFeatures } from '@/lib/cosmic'
import FeatureCard from '@/components/FeatureCard'

export const metadata = {
  title: 'Features — Quarantus',
  description: 'Explore the powerful features that make Quarantus the best choice for your team.',
}

export default async function FeaturesPage() {
  const features = await getFeatures()

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Powerful <span className="gradient-text">features</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Everything you need to build, ship, and scale your product.
        </p>
      </div>

      {features.length > 0 ? (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      ) : (
        <p className="mt-14 text-center text-gray-500">No features available yet.</p>
      )}
    </div>
  )
}