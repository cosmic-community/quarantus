// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Feature extends CosmicObject {
  type: 'features';
  metadata: {
    name?: string;
    description?: string;
    icon?: string;
    image?: CosmicImage;
  };
}

export interface PricingTier extends CosmicObject {
  type: 'pricing-tiers';
  metadata: {
    plan_name?: string;
    price?: string;
    billing_period?: string;
    description?: string;
    included_features?: string[];
    highlighted?: boolean;
    cta_text?: string;
  };
}

export interface DocumentationPage extends CosmicObject {
  type: 'documentation-pages';
  metadata: {
    title?: string;
    content?: string;
    category?: string;
    display_order?: number;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    customer_name?: string;
    role_company?: string;
    quote?: string;
    rating?: number;
    headshot?: CosmicImage;
  };
}

export interface Faq extends CosmicObject {
  type: 'faqs';
  metadata: {
    question?: string;
    answer?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}