import { Zap, Shield, MapPin, Clock, Phone } from "lucide-react";
import { motion } from "motion/react";
import { SITE, telLink } from "../config/site";

/* ================= DATA ================= */

const features = [
  {
    title: "Fast & Efficient Processing",
    description:
      "Smart automation ensures your registrations, GST filings, and compliance tasks are completed quickly and accurately.",
    icon: Zap
  },
  {
    title: "Enterprise-Level Security",
    description:
      "Industry-grade encryption and strict privacy controls protect your business data at every step.",
    icon: Shield
  }
];

/* ================= COMPONENT ================= */

const WhyEFilingCartSection = () => {
  return (
    <section className="relative bg-slate-950 py-28 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15),transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold tracking-widest text-brand-blue uppercase">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-4xl md:text-5xl font-black leading-tight">
              Why E-Filing Cart?
            </h2>

            <p className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed">
              E-Filing Cart combines intelligent automation with real expert guidance 
              to make legal, tax, and compliance processes faster, safer, and stress-free.
            </p>

            <div className="mt-12 space-y-6">
              {features.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="group flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blue/20">
                      <Icon className="text-brand-blue" />
                    </div>

                    <div>
                      <h4 className="text-lg font-bold">{item.title}</h4>
                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT PANEL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 backdrop-blur-xl shadow-2xl"
          >
            <p className="text-sm font-semibold tracking-widest text-brand-blue uppercase">
              Talk to Us
            </p>
            <p className="mt-3 text-3xl font-black">
              Real experts, real offices.
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Visit us, call us, or send an enquiry. Our team helps businesses across India.
            </p>

            {/* Offices */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SITE.offices.map((office) => (
                <div key={office.city} className="rounded-xl bg-white/5 p-4">
                  <div className="flex items-center gap-2 font-bold">
                    <MapPin size={16} className="text-brand-blue" />
                    {office.city}
                  </div>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    {office.address.join(" ")}
                  </p>
                </div>
              ))}
            </div>

            {/* Office hours */}
            <div className="mt-6 rounded-xl bg-white/5 p-4">
              <div className="flex items-center gap-2 font-bold mb-3">
                <Clock size={16} className="text-brand-blue" />
                Office Hours
              </div>
              <div className="space-y-1 text-sm">
                {SITE.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <span className="text-slate-400">{h.days}</span>
                    <span className={h.time === "Closed" ? "text-slate-500" : "font-semibold"}>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={telLink}
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-brand-blue py-3 font-bold hover:bg-white hover:text-slate-900 transition"
            >
              <Phone size={18} />
              {SITE.phoneDisplay}
            </a>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyEFilingCartSection;