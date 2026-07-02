# Quarantus

![App Preview](https://imgix.cosmicjs.com/fa93dd30-75b9-11f1-af5d-39f47753a5ca-autopilot-photo-1516387938699-a93567ec168e-1782957705851.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern SaaS landing page for **Quarantus**, powered by [Cosmic](https://www.cosmicjs.com). This app features a stunning homepage plus dedicated pages for features, pricing, documentation, testimonials, and FAQs — all driven by your existing Cosmic content model.

## Features

- 🚀 **Dynamic Homepage** — Hero, features grid, pricing preview, testimonials, and FAQ sections
- ⚡ **Features Page** — Showcase your product capabilities with icons and images
- 💳 **Pricing Page** — Beautiful pricing tiers with highlighted plans and feature lists
- 📚 **Documentation Hub** — Organized docs by category with individual doc pages
- 💬 **Testimonials** — Customer quotes with ratings and headshots
- ❓ **FAQ Section** — Accordion-style frequently asked questions
- 📱 **Fully Responsive** — Looks great on mobile, tablet, and desktop
- 🎨 **Modern Design** — Gradient accents, smooth animations, and clean typography

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a45c631bc97f04ea21873bb&clone_repository=6a45c736bc97f04ea218741b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a SaaS product website with features, pricing tiers, documentation pages, and customer testimonials.
>
> User instructions: A SaaS landing page with features, pricing tiers, FAQ, and testimonials"

### Code Generation Prompt

> Build a Next.js application for an online business called "quarantus". The content is managed in Cosmic CMS with the following object types: features, pricing-tiers, documentation-pages, testimonials, faqs. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: A SaaS landing page with features, pricing tiers, FAQ, and testimonials

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing the content types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)

4. Run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all features
const { objects: features } = await cosmic.objects
  .find({ type: 'features' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single documentation page
const { object } = await cosmic.objects
  .findOne({ type: 'documentation-pages', slug: 'getting-started' })
  .depth(1)
```

## Cosmic CMS Integration

This app reads from the following object types in your Cosmic bucket:

- **features** — name, description, icon, image
- **pricing-tiers** — plan_name, price, billing_period, description, included_features, highlighted, cta_text
- **documentation-pages** — title, content, category, display_order
- **testimonials** — customer_name, role_company, quote, rating, headshot
- **faqs** — question, answer

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Import the repo, add environment variables, and deploy
- **Netlify** — Connect your repo and configure build settings

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's dashboard.
<!-- README_END -->