import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock } from 'lucide-react';
import { ProductsSection } from './ProductsSection';
import { StartBusinessSection } from './StartBusinessSection';
import { FAQSection } from './FAQSection';
import { TrustBar } from './TrustBar';
import { ServiceQuickAccess } from './ServiceQuickAccess';
import { HowItWorks } from './HowItWorks';
import HeroBackground from "../assets/hero-background.jpg";
import WhyEFilingCartSection from './WhyEFilingCartSection'; // renamed
import { OFFICE_HOURS_SHORT, SITE } from '../config/site';
import { usePageMeta } from '../lib/seo';

// Hidden until the owner confirms they are real and permitted (see OWNER_TODO.md):
// <BrandLogos /> (client logos), <StatsSection /> (unverified numbers), <Testimonials />.

export const HomePage = () => {
  usePageMeta({
    path: "/",
    description:
      "E-Filing Cart offers online company registration, GST filing, trademark registration, income tax filing, MCA compliance, and business compliance services across India.",
  });

  return (
    <div className="relative">

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden pb-16 lg:pt-12 lg:pb-20">

        {/* ================= BACKGROUND IMAGE ================= */}
        <div className="absolute inset-0 -z-20">
          <img
            src={HeroBackground}
            alt=""
            className="w-full h-full object-cover scale-105 blur-[2px] opacity-50"
          />
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <div className="relative mx-auto max-w-5xl px-6 text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-100 text-brand-blue px-4 py-1 rounded-full text-sm font-semibold">
            Trusted Legal & Tax Compliance Platform for Indian Businesses
          </div>

          {/* Headline */}
          <h1 className="mt-6 text-5xl lg:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            India’s Trusted Online <br />
            <span className="text-brand-blue">
              Legal, Tax & Compliance Services Platform
            </span>
          </h1>

          {/* Subtext */}
          <p className="mt-6 text-md lg:text-lg text-slate-600 max-w-6xl mx-auto leading-relaxed">
            Manage your MCA, GST, and Income Tax compliance with <strong>E-Filing Cart</strong>. Our
            digital platform with expert CA & legal support ensures 
            end-to-end workflows, paperless filing, and secure documentation.
          </p>

          {/* ================= FEATURE PILLS ================= */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {[
              "GST Registrations & Filing",
              "Private Limited & LLP Registration",
              "Trademark Registration",
            ].map((feature, index) => (
              <span
                key={index}
                className="px-6 py-2 rounded-full border border-slate-300 text-sm font-semibold text-slate-700 bg-white/70 backdrop-blur hover:border-brand-blue hover:text-brand-blue hover:shadow-md transition-all duration-300"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* ================= CTA ================= */}
          <div className="mt-10">
            <Link
              to="/start-business"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-semibold text-white bg-gradient-to-b from-gray-800 via-black to-gray-900"
            >
              Start Your Business →
            </Link>

            <p className="text-sm text-slate-500 mt-2">
              Fast process • Expert support • 100% online
            </p>
          </div>

          {/* ================= TRUST SECTION ================= */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 text-sm text-slate-700 font-semibold">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-brand-blue" />
              Offices in {SITE.offices.map((o) => o.city).join(" & ")}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-brand-blue" />
              {OFFICE_HOURS_SHORT}
            </div>
          </div>

        </div>
      </section>

      {/* ================= OTHER SECTIONS ================= */}
      <TrustBar />
      <WhyEFilingCartSection />
      <ProductsSection />
      <HowItWorks />
      <StartBusinessSection />
      <FAQSection />
    </div>
  );
};