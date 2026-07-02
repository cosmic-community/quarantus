import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-lg font-extrabold">
              <span className="text-xl">🚀</span>
              <span className="gradient-text">quarantus</span>
            </Link>
            <p className="mt-3 text-sm text-gray-500">
              The modern platform to build, ship, and scale your product.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Product</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500">
              <li><Link href="/features" className="hover:text-brand-600">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-brand-600">Pricing</Link></li>
              <li><Link href="/docs" className="hover:text-brand-600">Docs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500">
              <li><Link href="/testimonials" className="hover:text-brand-600">Testimonials</Link></li>
              <li><Link href="/faq" className="hover:text-brand-600">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Get Started</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500">
              <li><Link href="/pricing" className="hover:text-brand-600">Sign Up</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-sm text-gray-400">
          © {year} Quarantus. All rights reserved.
        </div>
      </div>
    </footer>
  )
}