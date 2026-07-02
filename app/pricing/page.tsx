import { getPricingTiers } from '@/lib/cosmic'
import PricingCard from '@/components/PricingCard'

export const metadata = {
  title: 'Pricing — Quarantus',
  description: 'Simple, transparent pricing for teams of all sizes.',
}

export default async function PricingPage() {
  const tiers = await getPricingTiers()

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Simple, transparent <span className="gradient-text">pricing</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Choose the plan that&apos;s right for you. No hidden fees.
        </p>
      </div>

      {tiers.length > 0 ? (
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-3">
          {tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>
      ) : (
        <p className="mt-14 text-center text-gray-500">No pricing plans available yet.</p>
      )}
    </div>
  )
}