import { motion } from 'motion/react';
import { GraduationCap, Clock, Send } from 'lucide-react';
import { mailLink, SITE } from '../config/site';
import { usePageMeta } from '../lib/seo';

// Job listings, salaries, perks and the careers FAQ are hidden until the owner
// confirms them (see OWNER_TODO.md). Only the "no open positions" message is shown.

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export const CareersPage = () => {
  usePageMeta({
    title: 'Careers',
    path: '/careers',
    description: `Careers at E-Filing Cart. We have no open positions right now. Send your CV to ${SITE.email}.`,
  });

  return (
    <div className="bg-white selection:bg-brand-blue selection:text-white">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-white text-xs font-black uppercase tracking-[0.2em] mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
            </span>
            Careers at E-Filing Cart
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9]"
          >
            Design the <span className="text-brand-blue">future</span> <br /> 
            of Indian <span className="text-slate-500 italic">Business.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 mx-auto max-w-2xl text-xl text-slate-400 font-medium leading-relaxed"
          >
            We are building the operating system for compliance, on a mission to make compliance simple for Indian founders.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex flex-wrap justify-center gap-6"
          >
            <button
              type="button"
              onClick={() => scrollToId('open-roles')}
              className="bg-brand-blue hover:bg-white hover:text-brand-blue text-white px-10 py-5 rounded-2xl font-black transition-all shadow-2xl shadow-brand-blue/20"
            >
              Openings ↓
            </button>
            <button
              type="button"
              onClick={() => scrollToId('culture')}
              className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-black hover:bg-white/10 transition-all"
            >
              Our Culture
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= OPENINGS ================= */}
      <section id="open-roles" className="scroll-mt-24 py-24 lg:py-32 bg-slate-950 text-white rounded-[4rem] mx-4 lg:mx-10 my-20 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-5xl lg:text-7xl font-black tracking-tighter">Open Roles.</h2>
          <p className="mt-8 text-slate-300 text-xl leading-relaxed">
            We have no open positions right now. Send your CV to{' '}
            <a href={mailLink('CV')} className="font-bold text-white underline underline-offset-4 hover:text-brand-blue">
              {SITE.email}
            </a>.
          </p>
          <a
            href={mailLink('CV')}
            className="mt-12 bg-white text-slate-900 px-12 py-5 rounded-2xl font-black inline-flex items-center gap-3 hover:bg-brand-blue hover:text-white transition-all"
          >
            <Send size={20} />
            Send Your CV
          </a>
        </div>
      </section>

      {/* ================= VALUES SECTION (EDITORIAL) ================= */}
      <section id="culture" className="scroll-mt-24 py-24 lg:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Culture" 
                className="rounded-[3rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            <div className="space-y-12">
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">
                Not your average <br /> <span className="text-brand-blue">9-to-5.</span>
              </h2>
              
              <div className="space-y-10">
                <div className="flex gap-8 group">
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-slate-50 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                    <GraduationCap size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-2">Build a Career, Not a Job</h4>
                    <p className="text-slate-500 font-medium">We invest heavily in lateral growth. A developer today can be a product lead tomorrow.</p>
                  </div>
                </div>

                <div className="flex gap-8 group">
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-slate-50 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                    <Clock size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-2">Radical Ownership</h4>
                    <p className="text-slate-500 font-medium">We don't micromanage. You own your outcomes, and we give you the tools to win.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};