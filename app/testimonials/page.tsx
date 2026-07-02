import { getTestimonials } from '@/lib/cosmic'
import TestimonialCard from '@/components/TestimonialCard'

export const metadata = {
  title: 'Testimonials — Quarantus',
  description: 'See what our customers have to say about Quarantus.',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Loved by teams <span className="gradient-text">worldwide</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Don&apos;t just take our word for it — hear from our customers.
        </p>
      </div>

      {testimonials.length > 0 ? (
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      ) : (
        <p className="mt-14 text-center text-gray-500">No testimonials available yet.</p>
      )}
    </div>
  )
}