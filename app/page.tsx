import Link from 'next/link'
import {
  getFeatures,
  getPricingTiers,
  getTestimonials,
  getFaqs,
} from '@/lib/cosmic'
import FeatureCard from '@/components/FeatureCard'
import PricingCard from '@/components/PricingCard'
import TestimonialCard from '@/components/TestimonialCard'
import FaqAccordion from '@/components/FaqAccordion'

export default async function HomePage() {
  const [features, pricingTiers, testimonials, faqs] = await Promise.all([
    getFeatures(),
    getPricingTiers(),
    getTestimonials(),
    getFaqs(),
  ])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="gradient-bg absolute inset-0 opacity-[0.03]" />
        <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
          <span className="inline-block rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
            🚀 Introducing Quarantus
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
            Build, ship, and scale{' '}
            <span className="gradient-text">without limits</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            The all-in-one platform that helps modern teams move faster. Powerful
            features, transparent pricing, and world-class support.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/pricing"
              className="rounded-lg bg-brand-600 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Start Free Trial
            </Link>
            <Link
              href="/features"
              className="rounded-lg border border-gray-200 bg-white px-8 py-3 text-base font-semibold text-gray-900 transition-colors hover:bg-gray-50"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      {features.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Everything you need
              </h2>
              <p className="mt-4 text-gray-600">
                Powerful features designed to help your team succeed.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.slice(0, 6).map((feature) => (
                <FeatureCard key={feature.id} feature={feature} />
              ))}
            </div>
            {features.length > 6 && (
              <div className="mt-10 text-center">
                <Link
                  href="/features"
                  className="font-semibold text-brand-600 hover:text-brand-700"
                >
                  View all features →
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Pricing */}
      {pricingTiers.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-gray-600">
                Choose the plan that&apos;s right for you.
              </p>
            </div>
            <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
              {pricingTiers.map((tier) => (
                <PricingCard key={tier.id} tier={tier} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Loved by teams worldwide
              </h2>
              <p className="mt-4 text-gray-600">
                Don&apos;t just take our word for it.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.slice(0, 3).map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-gray-600">
                Everything you need to know.
              </p>
            </div>
            <div className="mt-12">
              <FaqAccordion faqs={faqs.slice(0, 5)} />
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="gradient-bg py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-100">
            Join thousands of teams building with Quarantus today.
          </p>
          <Link
            href="/pricing"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 text-base font-semibold text-brand-700 transition-colors hover:bg-brand-50"
          >
            Start Free Trial
          </Link>
        </div>
      </section>
    </div>
  )
}