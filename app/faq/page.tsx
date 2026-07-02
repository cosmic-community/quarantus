import { getFaqs } from '@/lib/cosmic'
import FaqAccordion from '@/components/FaqAccordion'

export const metadata = {
  title: 'FAQ — Quarantus',
  description: 'Frequently asked questions about Quarantus.',
}

export default async function FaqPage() {
  const faqs = await getFaqs()

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Frequently asked <span className="gradient-text">questions</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Everything you need to know about Quarantus.
        </p>
      </div>

      <div className="mt-14">
        <FaqAccordion faqs={faqs} />
      </div>
    </div>
  )
}