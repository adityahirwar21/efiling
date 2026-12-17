import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { findCategory, formatINR } from "../data/lookup";
import { NotFoundPage } from "./NotFoundPage";
import { usePageMeta } from "../lib/seo";
import type { Category } from "../types";

export const CategoryPage = () => {
  const { categoryId } = useParams();
  const category = findCategory(categoryId);

  if (!category) return <NotFoundPage />;

  return <CategoryView category={category} />;
};

const CategoryView = ({ category }: { category: Category }) => {
  const lowest = Math.min(...category.services.map((s) => s.pricing.ourPrice));
  usePageMeta({
    title: `${category.name} Services`,
    path: `/${category.id}`,
    description: `${category.name} services from E-Filing Cart: ${category.services
      .slice(0, 4)
      .map((s) => s.name)
      .join(", ")} and more. Prices from ${formatINR(lowest)}. Request a callback online.`,
  });

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 py-20 lg:py-24 text-white">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[800px] h-[400px] bg-brand-blue/20 blur-[140px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-400">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">{category.name}</span>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-4xl lg:text-6xl font-bold"
          >
            {category.name} <span className="text-brand-blue">Services</span>
          </motion.h1>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl">
            Choose a service to see what's included, the documents you need and the price.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx, 6) * 0.05 }}
              >
                <Link
                  to={`/${category.id}/${service.id}`}
                  className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 transition-all hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl"
                >
                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-brand-blue transition-colors">
                    {service.name}
                  </h2>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed flex-1">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-slate-100 pt-6">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {service.pricing.label}
                      </div>
                      <div className="mt-1 text-2xl font-black text-slate-900">
                        {formatINR(service.pricing.ourPrice)}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue">
                      View details
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-brand-blue p-8 lg:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold">Not sure which service you need?</h2>
              <p className="mt-2 text-white/80">Tell us about your business and our team will suggest the right option.</p>
            </div>
            <Link
              to="/start-business"
              className="shrink-0 rounded-2xl bg-white px-8 py-4 font-bold text-brand-blue hover:bg-slate-100 transition"
            >
              Get Expert Help
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
