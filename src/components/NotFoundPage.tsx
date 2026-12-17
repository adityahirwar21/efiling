import { Link, useLocation } from "react-router-dom";
import { usePageMeta } from "../lib/seo";
import { ArrowRight } from "lucide-react";
import { categories } from "../data/services";

export const NotFoundPage = () => {
  const { pathname } = useLocation();
  usePageMeta({
    title: "Page Not Found",
    path: pathname,
    description: "The page you are looking for doesn't exist or has moved.",
    noindex: true,
  });

  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-brand-blue">Error 404</p>
        <h1 className="mt-4 text-5xl lg:text-6xl font-black tracking-tight text-slate-900">
          Page not found
        </h1>
        <p className="mt-6 text-lg text-slate-500">
          The page you are looking for doesn't exist or has moved. Try one of these instead.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-blue px-8 py-4 font-bold text-white hover:bg-slate-900 transition"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-8 py-4 font-bold text-slate-700 hover:bg-slate-50 transition"
          >
            Contact Us
          </Link>
        </div>

        <div className="mt-16 border-t border-slate-100 pt-10">
          <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">Browse services</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/${category.id}`}
                className="group inline-flex items-center gap-1 rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700 hover:border-brand-blue hover:text-brand-blue transition"
              >
                {category.name}
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
