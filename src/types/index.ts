export interface Pricing {
  marketRate: number;
  ourPrice: number;
  label: string;
  savingsPercentage?: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  faqs: FAQ[];
  id: string;
  name: string;
  category: string;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  highlights: string[];
  documents: string[];
  process?: Step[];
  pricing: Pricing;
}

export interface Category {
  id: string;
  name: string;
  services: Service[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image?: string;
}
