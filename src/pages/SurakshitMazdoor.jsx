import React from "react";
import { useLightbox } from "../context/LightBoxContext";
import {
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  AlertTriangle,
  FileCheck,
  Users,
  IndianRupee,
  Star,
  Quote,
  Activity,
} from "lucide-react";

// --- ULTRA-PREMIUM GLASS CARD (Teal/Emerald Variant) ---
const GlassCard = ({ children, className = "", hover = true }) => (
  <div
    className={`relative overflow-hidden bg-white/50 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(20,83,94,0.06)] rounded-[2.5rem] p-8 md:p-10 ${
      hover
        ? "hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(20,83,94,0.12)] transition-all duration-500 group"
        : ""
    } ${className}`}
  >
    <div className="absolute inset-0 border-[0.5px] border-white/80 rounded-[2.5rem] pointer-events-none"></div>
    {children}
  </div>
);

// --- ANIMATED SECTION HEADER ---
const SectionHeader = ({ badge, title, subtitle }) => (
  <div className="text-center max-w-4xl mx-auto mb-20 px-4 relative z-10">
    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/50 backdrop-blur-md border border-teal-100 shadow-sm mb-6">
      <Star className="w-4 h-4 text-emerald-600 fill-emerald-600" />
      <span className="text-teal-900 font-bold uppercase tracking-[0.2em] text-xs">
        {badge}
      </span>
    </div>
    <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-[1.05]">
      {title}
    </h2>
    {subtitle && (
      <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium max-w-2xl mx-auto">
        {subtitle}
      </p>
    )}
  </div>
);

export default function SurakshitMazdoor() {
  const { openLightbox } = useLightbox();

  // Image Arrays for the Supercharged Lightbox
  const problemImages = [
    "/images/problem-1.jpg",
    "/images/problem-2.jpg",
    "/images/problem-3.jpg",
  ];
  const groundImages = [
    "/images/form-1.jpg",
    "/images/form-2.jpg",
    "/images/form-3.jpg",
  ];

  return (
    <main className="relative bg-[#f6f9f8] min-h-screen pt-32 pb-24 font-sans selection:bg-emerald-200 selection:text-teal-900 overflow-hidden text-slate-800">
      {/* --- DYNAMIC AURORA BACKGROUND (Teal & Emerald) --- */}
      <div className="fixed top-0 left-0 w-full h-[120vh] overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-teal-400/20 blur-[120px] mix-blend-multiply animate-pulse duration-[10000ms]"></div>
        <div
          className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-400/15 blur-[120px] mix-blend-multiply animate-pulse duration-[8000ms]"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-cyan-200/20 blur-[150px] mix-blend-multiply"></div>
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="max-w-[90rem] mx-auto px-4 md:px-8 mb-40 relative scroll-mt-32"
      >
        <div className="bg-gradient-to-br from-[#0f272e] via-[#1a404c] to-[#205763] rounded-[3rem] p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-[0_30px_60px_rgba(15,39,46,0.25)] text-white border border-teal-800/50">
          {/* Subtle Grid Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Glow Effect inside Hero */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-16 items-center">
            <div className="xl:col-span-7">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-sm mb-8">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-teal-100 font-bold text-xs uppercase tracking-[0.2em]">
                  Worker Protection Initiative
                </span>
              </div>

              <h1 className="text-5xl md:text-[6.5rem] font-black text-white tracking-tighter leading-[1] mb-8 drop-shadow-md">
                Protecting Workers. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
                  Securing Families.
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-teal-50/80 leading-relaxed mb-12 max-w-2xl font-medium">
                Helping informal and industrial workers access low-cost
                accidental insurance and practical financial protection.
              </p>

              <a
                href="#solution"
                className="group inline-flex items-center gap-3 px-10 py-5 bg-white text-teal-950 font-black text-lg rounded-[2rem] shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:shadow-[0_20px_40px_rgba(255,255,255,0.3)] hover:scale-105 transition-all"
              >
                See Our Approach
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Floating Hero Stats */}
            <div className="xl:col-span-5 grid gap-6">
              {[
                { label: "Workers Targeted", value: "100+", icon: Users },
                {
                  label: "Cumulative Coverage",
                  value: "₹2 Crore",
                  icon: ShieldCheck,
                },
                {
                  label: "Annual Premium/Worker",
                  value: "₹20",
                  icon: IndianRupee,
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="group bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] p-8 hover:bg-white/20 transition-all duration-300 flex items-center gap-6 cursor-default"
                >
                  <div className="w-16 h-16 rounded-2xl bg-teal-900/50 flex items-center justify-center border border-teal-500/30 group-hover:scale-110 transition-transform duration-500">
                    <stat.icon className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-4xl font-black text-white mb-1 tracking-tight">
                      {stat.value}
                    </h3>
                    <p className="text-teal-200 font-semibold tracking-wide text-sm uppercase">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM */}
      <section
        id="problem"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-20 scroll-mt-32"
      >
        <SectionHeader
          badge="The Challenge"
          title="Vulnerable by default."
          subtitle="Many workers remain financially exposed to accidents, despite low-cost protection schemes existing."
        />

        {/* Uniform Grid Gallery for Problem Images */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {problemImages.map((img, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl border border-white/60 group bg-slate-100"
              onClick={() => openLightbox(problemImages, i)}
            >
              <img
                src={img}
                alt="Problem Context"
                className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transform group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-teal-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <div className="bg-white/90 backdrop-blur-md text-teal-900 text-sm font-bold px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  View Gallery
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bento Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "LOW AWARENESS",
              desc: "Many workers do not know that affordable accidental insurance options exist.",
              icon: AlertTriangle,
            },
            {
              title: "DOCUMENTATION",
              desc: "Eligibility, paperwork, and bank linkage often become barriers to access.",
              icon: FileCheck,
            },
            {
              title: "FINANCIAL RISK",
              desc: "One accident can deeply affect the income stability of an entire family.",
              icon: Activity,
            },
            {
              title: "NO SAFETY NET",
              desc: "Workers often remain outside formal financial protection systems.",
              icon: ShieldCheck,
            },
          ].map((item, i) => (
            <GlassCard key={i} className="!p-8 group">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-teal-600 to-emerald-400 opacity-80" />
              <item.icon className="w-10 h-10 text-teal-600 mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight">
                {item.title}
              </h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                {item.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 3. APPROACH / SOLUTION */}
      <section
        id="solution"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative z-10">
            <div className="inline-block px-4 py-2 bg-emerald-100/50 border border-emerald-200 text-emerald-700 font-bold uppercase tracking-widest text-xs rounded-full mb-6">
              Our Approach
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight">
              Bridging the gap.
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-8 font-medium">
              We don't just tell workers about insurance. We identify them,
              assist in enrollment, and handle the paperwork to convert
              awareness into actual protection.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <GlassCard className="flex flex-col justify-center text-center !p-8 bg-white/80">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-700 font-black text-2xl mx-auto mb-6 shadow-inner border border-teal-100">
                1
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">
                Identify
              </h3>
              <p className="text-slate-600 font-medium text-sm">
                Map eligible workers and understand protection gaps.
              </p>
            </GlassCard>
            <GlassCard className="flex flex-col justify-center text-center !p-8 bg-gradient-to-b from-teal-50 to-white border-teal-200">
              <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl mx-auto mb-6 shadow-lg shadow-teal-500/30">
                2
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">Assist</h3>
              <p className="text-slate-600 font-medium text-sm">
                Support with forms, bank linkage, and nominee details.
              </p>
            </GlassCard>
            <GlassCard className="flex flex-col justify-center text-center !p-8 bg-white/80">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-700 font-black text-2xl mx-auto mb-6 shadow-inner border border-teal-100">
                3
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">Enable</h3>
              <p className="text-slate-600 font-medium text-sm">
                Unlock accidental insurance for family security.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* 4. THE SCHEME (PMSBY) */}
      <section
        id="scheme"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-20 scroll-mt-32"
      >
        <GlassCard className="!p-0 overflow-hidden bg-gradient-to-br from-slate-900 to-teal-950 text-white border-none shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 flex flex-col justify-center">
              <div className="inline-block px-4 py-2 bg-white/10 border border-white/20 text-teal-100 font-bold uppercase tracking-widest text-xs rounded-full mb-6 w-fit">
                The Scheme
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                What is PMSBY?
              </h2>
              <p className="text-xl text-teal-100/80 leading-relaxed font-medium">
                Pradhan Mantri Suraksha Bima Yojana is a low-cost accidental
                insurance scheme that provides meaningful financial protection
                in the event of accidental death or disability.
              </p>
            </div>
            <div className="p-12 md:p-20 bg-white/5 border-l border-white/10 flex flex-col justify-center gap-6 backdrop-blur-sm">
              <div className="bg-white/10 border border-white/20 rounded-[2rem] p-6 flex justify-between items-center hover:bg-white/20 transition-colors">
                <span className="text-lg font-bold text-teal-100">Premium</span>
                <span className="text-2xl font-black text-white">
                  ₹20 / year
                </span>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-[2rem] p-6 flex justify-between items-center hover:bg-white/20 transition-colors">
                <span className="text-lg font-bold text-teal-100">
                  Coverage
                </span>
                <span className="text-2xl font-black text-emerald-400">
                  Up to ₹2,00,000
                </span>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-[2rem] p-6 flex justify-between items-center hover:bg-white/20 transition-colors">
                <span className="text-lg font-bold text-teal-100">Type</span>
                <span className="text-xl font-black text-white text-right">
                  Accidental Insurance
                </span>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* 5. IMPACT BENTO BOX */}
      <section
        id="impact"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20"
      >
        <SectionHeader
          badge="Impact"
          title="Massive security. Micro premium."
          subtitle="A very small premium can unlock meaningful financial protection for a large number of workers."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard className="text-center bg-gradient-to-b from-white/80 to-transparent">
            <h3 className="text-6xl font-black text-teal-700 mb-4 tracking-tighter">
              100+
            </h3>
            <p className="text-slate-800 font-bold text-lg">Workers Targeted</p>
            <p className="text-slate-500 mt-2 text-sm font-medium">
              For enrollment and processing.
            </p>
          </GlassCard>

          <GlassCard className="text-center bg-gradient-to-b from-teal-700 to-emerald-700 !border-teal-400/50 text-white transform md:-translate-y-4 shadow-[0_20px_40px_rgba(20,83,94,0.3)]">
            <h3 className="text-6xl font-black text-white mb-4 tracking-tighter">
              ₹2 Cr
            </h3>
            <p className="text-teal-100 font-bold text-lg">
              Potential Protection
            </p>
            <p className="text-teal-200/80 mt-2 text-sm font-medium">
              Cumulative safety net enabled.
            </p>
          </GlassCard>

          <GlassCard className="text-center bg-gradient-to-b from-white/80 to-transparent">
            <h3 className="text-6xl font-black text-teal-700 mb-4 tracking-tighter">
              ₹2,000
            </h3>
            <p className="text-slate-800 font-bold text-lg">
              Total Annual Premium
            </p>
            <p className="text-slate-500 mt-2 text-sm font-medium">
              To cover 100 workers for a year.
            </p>
          </GlassCard>

          <GlassCard className="text-center bg-gradient-to-b from-white/80 to-transparent transform md:-translate-y-4 flex flex-col justify-center">
            <HeartHandshake className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">
              REAL SECURITY
            </h3>
            <p className="text-slate-500 font-medium">
              Improved financial safety for workers and their families.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* 6. GROUND WORK GALLERY */}
      <section
        id="ground"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20 border-t border-teal-100/50"
      >
        <SectionHeader
          badge="Ground Work"
          title="Action over words."
          subtitle="Real field implementation makes the initiative credible — from outreach to actual form filling."
        />

        {/* Uniform Grid for Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {groundImages.map((img, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl border border-white/60 group bg-slate-100"
              onClick={() => openLightbox(groundImages, i)}
            >
              <img
                src={img}
                alt={`Ground work ${i + 1}`}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-teal-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <div className="bg-white/90 backdrop-blur-md text-teal-900 text-sm font-bold px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  View Gallery
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="!p-8">
            <h3 className="text-xl font-black text-slate-900 mb-3">Outreach</h3>
            <p className="text-slate-600 font-medium">
              Workers are informed in simple language about why accidental
              insurance matters.
            </p>
          </GlassCard>
          <GlassCard className="!p-8">
            <h3 className="text-xl font-black text-slate-900 mb-3">
              Form Support
            </h3>
            <p className="text-slate-600 font-medium">
              Hands-on help is provided for accurate and complete enrollment
              documentation.
            </p>
          </GlassCard>
          <GlassCard className="!p-8 bg-teal-50/50">
            <h3 className="text-xl font-black text-teal-800 mb-3">
              Real Impact
            </h3>
            <p className="text-slate-600 font-medium">
              Coverage is not just discussed — it is actually enabled for
              workers on the ground.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* 7. FOUNDER STORY */}
      <section
        id="founder"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20 border-t border-teal-100/50"
      >
        <GlassCard className="!p-0 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Side */}
            <div className="relative min-h-[500px] lg:min-h-full bg-slate-200">
              <img
                src="/images/founder.jpg"
                alt="Daksh Agarwal"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <p className="text-white font-black text-3xl">Daksh Agarwal</p>
                <p className="text-teal-200 font-bold uppercase tracking-widest text-sm">
                  Founder
                </p>
              </div>
            </div>

            {/* Text Side */}
            <div className="p-12 md:p-20 flex flex-col justify-center bg-white/80">
              <Quote className="w-12 h-12 text-teal-300 mb-8" />
              <h3 className="text-4xl font-black text-slate-900 mb-8">
                Why was this initiative created?
              </h3>
              <p className="text-xl text-slate-600 leading-relaxed mb-6 font-medium">
                "Through work on Skill Passbook and direct exposure to labour
                realities, it became clear that workers face not only employment
                challenges, but also a lack of financial protection."
              </p>
              <p className="text-xl text-slate-600 leading-relaxed font-medium">
                "Skilled workers often spend years contributing to industries,
                yet remain vulnerable to sudden accidents that can affect entire
                families. Surakshit Mazdoor was created as a practical
                initiative to bridge workers to affordable accidental insurance
                and strengthen their safety net."
              </p>
            </div>
          </div>
        </GlassCard>
      </section>
    </main>
  );
}
