import React from "react";
import { useLightbox } from "../context/LightBoxContext";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Users,
  PlayCircle,
  Star,
  Quote,
  Send,
  Newspaper,
} from "lucide-react";

// --- ULTRA-PREMIUM GLASS CARD ---
const GlassCard = ({ children, className = "", hover = true }) => (
  <div
    className={`relative overflow-hidden bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(31,38,135,0.05)] rounded-[2.5rem] p-8 md:p-10 ${
      hover
        ? "hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(31,38,135,0.1)] transition-all duration-500 group"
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
    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/50 backdrop-blur-md border border-white/80 shadow-sm mb-6">
      <Star className="w-4 h-4 text-indigo-600 fill-indigo-600" />
      <span className="text-indigo-900 font-bold uppercase tracking-[0.2em] text-xs">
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

export default function SkillPassbook() {
  const { openLightbox } = useLightbox();

  const fieldImages = [
    "/images/field1.jpg",
    "/images/field2.jpg",
    "/images/field3.jpg",
    "/images/field4.jpg",
    "/images/field5.jpg",
    "/images/field6.jpg",
  ];

  return (
    <main className="relative bg-[#f4f7f9] min-h-screen pt-32 pb-24 font-sans selection:bg-indigo-300 selection:text-indigo-900 overflow-hidden text-slate-800">
      {/* --- DYNAMIC AURORA BACKGROUND --- */}
      <div className="fixed top-0 left-0 w-full h-[120vh] overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-400/20 blur-[120px] mix-blend-multiply animate-pulse duration-[10000ms]"></div>
        <div
          className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-cyan-400/20 blur-[120px] mix-blend-multiply animate-pulse duration-[8000ms]"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-blue-400/10 blur-[150px] mix-blend-multiply"></div>
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="about"
        className="max-w-[90rem] mx-auto px-4 md:px-8 mb-40 relative scroll-mt-32"
      >
        <div className="text-center max-w-5xl mx-auto pt-10 md:pt-20">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-sm mb-8 hover:scale-105 transition-transform cursor-pointer">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping absolute"></span>
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 relative"></span>
            <span className="text-slate-800 font-bold text-sm tracking-wide ml-2">
              Worker Recognition Initiative 2026
            </span>
          </div>

          <h1 className="text-6xl md:text-[7.5rem] font-black text-slate-900 tracking-tighter leading-[0.95] mb-10 drop-shadow-sm">
            Turning invisible labour into <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              visible dignity.
            </span>
          </h1>

          <p className="text-xl md:text-3xl text-slate-600 leading-relaxed mb-14 max-w-3xl mx-auto font-medium">
            Building trust between experienced workers and companies through
            verified, credible skill documentation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="#impact"
              className="group relative px-10 py-5 bg-slate-900 text-white font-bold text-lg rounded-[2rem] hover:bg-slate-800 transition-all hover:scale-105 hover:shadow-[0_20px_40px_rgba(15,23,42,0.3)] flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              See The Impact
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#proof"
              className="px-10 py-5 bg-white/50 backdrop-blur-xl border border-white/80 text-slate-900 font-bold text-lg rounded-[2rem] hover:bg-white transition-all hover:scale-105 shadow-sm flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              <PlayCircle className="w-6 h-6 text-indigo-600" />
              Watch Proof
            </a>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM */}
      <section
        id="problem"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-20 scroll-mt-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative z-10">
            <div className="inline-block px-4 py-2 bg-red-100/50 border border-red-200 text-red-700 font-bold uppercase tracking-widest text-xs rounded-full mb-6">
              The Gap
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight">
              Skill without a signature.
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-8 font-medium">
              Workers know the machines, the tools, and the problems. But
              without documented proof, their expertise is invisible outside the
              factory floor. This limits credibility, mobility, and access to
              better jobs.
            </p>
            <div className="relative h-64 rounded-[2rem] overflow-hidden border border-white shadow-xl">
              <img
                src="/images/problem1.jpg"
                alt="Problem"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
                onClick={() => openLightbox("/images/problem1.jpg")}
              />
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-1"></div>

          {/* 3. THE SOLUTION */}
          <GlassCard
            id="solution"
            className="lg:col-span-6 bg-gradient-to-br from-white/90 to-blue-50/90 !border-white !p-12 lg:-translate-y-12 scroll-mt-32"
          >
            <div className="inline-block px-4 py-2 bg-emerald-100/50 border border-emerald-200 text-emerald-700 font-bold uppercase tracking-widest text-xs rounded-full mb-6">
              Our Response
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight">
              Making experience visible.
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium">
              Skill Passbook transforms practical worker experience into a
              credible, verifiable profile. We give workers proof, give industry
              clarity, and turn invisible experience into visible value.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div
                className="relative h-48 rounded-3xl overflow-hidden shadow-lg border border-white group cursor-pointer"
                onClick={() => openLightbox("/images/solution1.jpg")}
              >
                <img
                  src="/images/solution1.jpg"
                  alt="Solution"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div
                className="relative h-48 rounded-3xl overflow-hidden shadow-lg border border-white group cursor-pointer"
                onClick={() => openLightbox("/images/solution2.jpg")}
              >
                <img
                  src="/images/solution2.jpg"
                  alt="Solution"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 4. IMPACT */}
      <section
        id="impact"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20"
      >
        <SectionHeader
          badge="The Scale"
          title="Real impact in real numbers."
          subtitle="This isn't just an idea. It's actively deployed and changing lives on the ground."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard className="text-center bg-gradient-to-b from-white/80 to-transparent">
            <Users className="w-12 h-12 text-indigo-500 mx-auto mb-6" />
            <h3 className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">
              100+
            </h3>
            <p className="text-slate-600 font-bold text-lg">Workers Enrolled</p>
            <p className="text-slate-500 mt-2 text-sm">
              Into a recognition-oriented framework.
            </p>
          </GlassCard>

          <GlassCard className="text-center bg-gradient-to-b from-indigo-600/90 to-blue-700/90 !border-indigo-400/50 text-white transform md:-translate-y-4 shadow-[0_20px_40px_rgba(79,70,229,0.2)]">
            <Zap className="w-12 h-12 text-cyan-300 mx-auto mb-6" />
            <h3 className="text-6xl font-black text-white mb-4 tracking-tighter">
              ₹2Cr+
            </h3>
            <p className="text-indigo-100 font-bold text-lg">
              Potential Impact
            </p>
            <p className="text-indigo-200/80 mt-2 text-sm">
              Unlocked through worker recognition.
            </p>
          </GlassCard>

          <GlassCard className="text-center bg-gradient-to-b from-white/80 to-transparent">
            <ShieldCheck className="w-12 h-12 text-indigo-500 mx-auto mb-6" />
            <h3 className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">
              5+
            </h3>
            <p className="text-slate-600 font-bold text-lg">
              Companies Engaged
            </p>
            <p className="text-slate-500 mt-2 text-sm">
              Connected to implementation efforts.
            </p>
          </GlassCard>

          <GlassCard className="text-center bg-gradient-to-b from-white/80 to-transparent transform md:-translate-y-4">
            <Star className="w-12 h-12 text-indigo-500 mx-auto mb-6" />
            <h3 className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">
              3
            </h3>
            <p className="text-slate-600 font-bold text-lg">
              Agreements Signed
            </p>
            <p className="text-slate-500 mt-2 text-sm">
              To support credibility and adoption.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* 5. PERFECT GRID FIELD GALLERY */}
      <section
        id="field"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20 border-t border-blue-100/50"
      >
        <SectionHeader
          badge="Field Work"
          title="On the ground."
          subtitle="Skill Passbook is rooted in real field engagement, worker interaction, and direct implementation efforts."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {fieldImages.map((img, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl border border-white/60 group bg-slate-100"
              onClick={() => openLightbox(fieldImages, i)}
            >
              <img
                src={img}
                alt={`Field work ${i + 1}`}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-indigo-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <div className="bg-white/90 backdrop-blur-md text-slate-900 text-sm font-bold px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
                  View Gallery
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. PROOF (VIDEOS & FOUNDER) */}
      <section
        id="proof"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20 border-t border-blue-100/50"
      >
        <SectionHeader
          badge="The Proof"
          title="Voices from the field."
          subtitle="Don't just take our word for it. Listen to the workers and contractors."
        />

        {/* Videos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-32">
          <GlassCard className="!p-4 bg-slate-900 !border-slate-800">
            <div className="relative rounded-[2rem] overflow-hidden bg-black aspect-video group shadow-inner">
              <video
                controls
                className="w-full h-full outline-none opacity-90 group-hover:opacity-100 transition-opacity"
              >
                <source src="videos/worker-testimonial.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-3 w-3 rounded-full bg-red-500"></span>
                <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                  Worker Testimonial
                </span>
              </div>
              <h3 className="text-3xl font-black text-white mb-1">
                Dilip Kumar
              </h3>
              <p className="text-slate-400 font-medium text-lg">
                Machine Operator, AS Ferrum
              </p>
            </div>
          </GlassCard>

          <GlassCard className="!p-4 bg-slate-900 !border-slate-800">
            <div className="relative rounded-[2rem] overflow-hidden bg-black aspect-video group shadow-inner">
              <video
                controls
                className="w-full h-full outline-none opacity-90 group-hover:opacity-100 transition-opacity"
              >
                <source
                  src="videos/contractor-testimonial.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-3 w-3 rounded-full bg-emerald-500"></span>
                <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                  Contractor Testimonial
                </span>
              </div>
              <h3 className="text-3xl font-black text-white mb-1">
                Rajesh Sharma
              </h3>
              <p className="text-slate-400 font-medium text-lg">
                Ring Workshop, Bombay Engineering
              </p>
            </div>
          </GlassCard>
        </div>

        {/* Founder Story */}
        <div id="founder" className="scroll-mt-32">
          <GlassCard className="!p-0 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <Quote className="w-12 h-12 text-indigo-300 mb-8" />
                <h3 className="text-4xl font-black text-slate-900 mb-6">
                  Why it began
                </h3>
                <p className="text-xl text-slate-600 leading-relaxed mb-6 font-medium">
                  "Growing up around an industrial environment, I saw workers
                  with remarkable experience, discipline, and practical
                  knowledge. Many understood complex processes deeply, but
                  lacked a formal record to prove their capabilities."
                </p>
                <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
                  "That gap felt fundamentally unfair. Their skill was real, but
                  professionally invisible. Skill Passbook was created to change
                  that."
                </p>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">
                    The Founder
                  </h4>
                  <p className="text-slate-500">Skill Passbook Initiative</p>
                </div>
              </div>
              <div className="relative min-h-[400px] bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center p-12">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at center, white 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                ></div>
                <div className="relative z-10 bg-white/20 backdrop-blur-xl border border-white/50 p-10 rounded-[2.5rem] text-center shadow-2xl max-w-sm w-full">
                  <h4 className="text-3xl font-black text-white mb-4 tracking-tight">
                    Skill Passbook
                  </h4>
                  <div className="space-y-3">
                    <p className="text-white/90 font-bold text-lg bg-white/10 py-2 rounded-xl">
                      Recognising skill.
                    </p>
                    <p className="text-white/90 font-bold text-lg bg-white/10 py-2 rounded-xl">
                      Restoring dignity.
                    </p>
                    <p className="text-white/90 font-bold text-lg bg-white/10 py-2 rounded-xl">
                      Building trust.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 7. NEWSPAPER CUT OUT */}
      <section className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20 border-t border-blue-100/50">
        <SectionHeader
          badge="Press"
          title="Making Headlines."
          subtitle="Skill Passbook is driving local impact and gaining recognition."
        />

        <GlassCard className="!p-4 sm:!p-8 bg-white/60">
          <div
            className="relative w-full overflow-hidden rounded-[2rem] border border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.08)] cursor-pointer group bg-slate-100 flex items-center justify-center"
            onClick={() =>
              openLightbox("/images/cut-out.jpeg")
            } /* Assumes .jpg extension, update to .png if necessary */
          >
            <img
              src="/images/cut-out.jpeg"
              alt="Newspaper Cut Out"
              className="w-full h-auto max-h-[75vh] object-contain group-hover:scale-[1.02] transition-transform duration-700"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-indigo-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
              <div className="bg-white/90 backdrop-blur-md text-slate-900 text-sm font-bold px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <Newspaper className="w-5 h-5 text-indigo-600" />
                View Full Article
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* 8. CONTACT */}
      <section
        id="contact"
        className="max-w-[90rem] mx-auto px-4 md:px-8 py-32 scroll-mt-20 border-t border-blue-100/50"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Side: Contact Info (Dark Card) */}
          <GlassCard className="lg:col-span-5 bg-gradient-to-br from-indigo-700 via-blue-600 to-cyan-500 !border-indigo-400/40 text-white !p-12 flex flex-col justify-between shadow-[0_20px_40px_rgba(79,70,229,0.3)]">
            {/* Decorative inner glow so it pops */}
            <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/20 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 mb-8 shadow-sm">
                <span className="text-white font-extrabold uppercase tracking-[0.2em] text-xs drop-shadow-sm">
                  Let's Connect
                </span>
              </div>
              <h2 className="text-5xl font-black mb-8 tracking-tight text-white drop-shadow-md">
                Partner with us.
              </h2>
              <p className="text-indigo-50 text-xl leading-relaxed mb-12 font-medium">
                Whether you want to implement the passbook in your workforce, or
                learn more about the initiative, we're ready to build.
              </p>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-5 p-5 bg-white/10 rounded-[1.5rem] border border-white/20 backdrop-blur-md shadow-sm hover:bg-white/20 transition-all cursor-default">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-black text-xl shadow-inner border border-white/10">
                  @
                </div>
                <span className="font-bold text-lg text-white tracking-wide">
                  yourname@example.com
                </span>
              </div>
              <div className="flex items-center gap-5 p-5 bg-white/10 rounded-[1.5rem] border border-white/20 backdrop-blur-md shadow-sm hover:bg-white/20 transition-all cursor-default">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-black text-xl shadow-inner border border-white/10">
                  #
                </div>
                <span className="font-bold text-lg text-white tracking-wide">
                  +91 XXXXX XXXXX
                </span>
              </div>
            </div>
          </GlassCard>

          {/* Right Side: Form (Light Card) */}
          <GlassCard className="lg:col-span-7 !p-12 bg-white/50">
            <h3 className="text-3xl font-black text-slate-900 mb-8">
              Send a Message
            </h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-800 ml-2 uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-[1.5rem] bg-white border-2 border-slate-200/60 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-semibold text-slate-900 shadow-sm placeholder:text-slate-400"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-800 ml-2 uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-[1.5rem] bg-white border-2 border-slate-200/60 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-semibold text-slate-900 shadow-sm placeholder:text-slate-400"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-800 ml-2 uppercase tracking-widest">
                  Company / Organisation
                </label>
                <input
                  type="text"
                  placeholder="Your Company Name"
                  className="w-full px-6 py-4 rounded-[1.5rem] bg-white border-2 border-slate-200/60 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-semibold text-slate-900 shadow-sm placeholder:text-slate-400"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-800 ml-2 uppercase tracking-widest">
                  How can we collaborate?
                </label>
                <textarea
                  placeholder="Tell us about your requirements..."
                  className="w-full px-6 py-4 rounded-[1.5rem] bg-white border-2 border-slate-200/60 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-semibold text-slate-900 shadow-sm min-h-[160px] resize-y placeholder:text-slate-400"
                ></textarea>
              </div>
              <button
                type="submit"
                className="group flex items-center justify-center gap-3 px-10 py-5 bg-indigo-600 text-white font-bold text-lg rounded-[2rem] hover:bg-indigo-700 transition-all hover:scale-[1.02] shadow-[0_10px_30px_rgba(79,70,229,0.3)] hover:shadow-[0_20px_40px_rgba(79,70,229,0.4)] w-full md:w-auto mt-4"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </GlassCard>
        </div>
      </section>
    </main>
  );
}
