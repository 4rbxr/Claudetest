"use client";

import Link from "next/link";
import {
  Globe,
  FileText,
  Megaphone,
  ArrowRight,
  Zap,
  Shield,
  Layers,
  Sparkles,
  CheckCircle,
  Star,
  Cpu,
} from "lucide-react";
import {
  Reveal,
  Reveal3D,
  TiltCard,
  ParallaxSection,
  CountUp,
} from "@/components/ScrollAnimations";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const services = [
  {
    icon: Globe,
    title: "AI Website Builder",
    description:
      "Describe your dream website and watch AI build it in seconds. Full HTML/CSS/JS generation with live preview, responsive design, and one-click export.",
    href: "/website-builder",
    color: "from-violet-500 to-purple-600",
    borderHover: "hover:border-violet-500/40",
    shadowHover: "hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]",
    features: ["Prompt-to-website", "Live preview", "Responsive design", "Export code"],
  },
  {
    icon: FileText,
    title: "PDF Tools",
    description:
      "Complete PDF toolkit powered by AI. Merge, split, compress, convert, and extract data from PDFs with enterprise-grade reliability.",
    href: "/pdf-tools",
    color: "from-blue-500 to-cyan-600",
    borderHover: "hover:border-blue-500/40",
    shadowHover: "hover:shadow-[0_0_30px_rgba(37,99,235,0.15)]",
    features: ["Merge & Split", "Compress", "PDF to Word", "Extract text"],
  },
  {
    icon: Megaphone,
    title: "Ad Creative Generator",
    description:
      "Generate scroll-stopping ad creatives for any platform. AI analyzes your brand and creates high-converting visuals with compelling copy.",
    href: "/ad-creative",
    color: "from-emerald-500 to-teal-600",
    borderHover: "hover:border-emerald-500/40",
    shadowHover: "hover:shadow-[0_0_30px_rgba(5,150,105,0.15)]",
    features: ["Multi-platform", "Brand-aware", "A/B variants", "Copy generation"],
  },
];

const stats = [
  { value: 50000, suffix: "+", label: "Websites Built" },
  { value: 2000000, suffix: "+", label: "PDFs Processed" },
  { value: 500000, suffix: "+", label: "Ads Created" },
  { value: 99.9, suffix: "%", label: "Uptime" },
];

const reasons = [
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "AI-powered processing delivers results in seconds, not minutes. Build a website in 30 seconds, process PDFs instantly.",
    gradient: "from-amber-500/10 to-orange-500/10",
    iconColor: "text-amber-400",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "Bank-level encryption, SOC2 compliance, and GDPR-ready. Your data stays private and secure.",
    gradient: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-400",
  },
  {
    icon: Layers,
    title: "All-in-One Platform",
    desc: "Three services, one subscription, one dashboard. No need to switch between different tools and providers.",
    gradient: "from-violet-500/10 to-purple-500/10",
    iconColor: "text-violet-400",
  },
  {
    icon: Star,
    title: "Premium Quality",
    desc: "Enterprise-grade output rivalling agencies. Our models are fine-tuned on millions of high-quality designs.",
    gradient: "from-emerald-500/10 to-teal-500/10",
    iconColor: "text-emerald-400",
  },
  {
    icon: Cpu,
    title: "Cutting-Edge AI",
    desc: "Powered by the latest generative models. Continuously learning and improving with every generation.",
    gradient: "from-rose-500/10 to-pink-500/10",
    iconColor: "text-rose-400",
  },
  {
    icon: Sparkles,
    title: "No Design Skills Needed",
    desc: "Just describe what you want in plain English. Our AI handles design, layout, copy, and code for you.",
    gradient: "from-sky-500/10 to-indigo-500/10",
    iconColor: "text-sky-400",
  },
];

const testimonials = [
  {
    quote: "AIForge replaced three separate tools for our agency. The website builder alone saved us 40 hours a month.",
    name: "Sarah Chen",
    role: "Creative Director, Pixel Agency",
  },
  {
    quote: "The PDF tools are incredibly fast. We process thousands of documents daily and it never misses a beat.",
    name: "Marcus Obi",
    role: "Operations Lead, DocuFlow",
  },
  {
    quote: "Our ad CTR improved 3x after switching to AIForge's creative generator. The AI just gets our brand.",
    name: "Elena Ruiz",
    role: "Head of Growth, NovaBrand",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ========== HERO ========== */}
      <section className="relative overflow-hidden noise-overlay">
        {/* Animated background orbs */}
        <div className="absolute top-[-10%] left-[15%] w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[100px] animate-orb-1" />
        <div className="absolute top-[10%] right-[10%] w-[450px] h-[450px] bg-blue-600/20 rounded-full blur-[100px] animate-orb-2" />
        <div className="absolute bottom-[-5%] left-[40%] w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[100px] animate-orb-3" />

        {/* Decorative rotating ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03]">
          <div className="w-full h-full rounded-full border border-white animate-spin-slow" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-44 z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <Reveal delay={100}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-700/60 bg-zinc-800/40 text-sm text-zinc-300 mb-8 shimmer-line">
                <Sparkles className="w-4 h-4 text-violet-400" />
                Three AI-powered services, one platform
              </div>
            </Reveal>

            {/* Headline */}
            <Reveal delay={250} duration={900} distance={50}>
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight mb-6 leading-[0.95]">
                Build. Transform.{" "}
                <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
                  Create.
                </span>
              </h1>
            </Reveal>

            {/* Subtitle */}
            <Reveal delay={450} duration={800}>
              <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                AI Website Builder, PDF Tools, and Ad Creative Generator — all in one
                powerful platform. No switching between tools, no extra subscriptions.
              </p>
            </Reveal>

            {/* CTA buttons */}
            <Reveal delay={600}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/website-builder"
                  className="group w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20 hover:shadow-violet-600/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Start Building Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/pricing"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-zinc-700/60 text-zinc-300 hover:bg-white/5 hover:border-zinc-600 transition-all text-center hover:scale-[1.02] active:scale-[0.98]"
                >
                  View Pricing
                </Link>
              </div>
            </Reveal>

            {/* Floating mini-cards preview */}
            <Reveal3D delay={800} rotateX={15} scale={0.88} duration={1100}>
              <div className="mt-16 sm:mt-20 relative mx-auto max-w-3xl">
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {[
                    { icon: Globe, label: "Website Builder", color: "from-violet-600/80 to-purple-700/80", glow: "shadow-violet-600/20" },
                    { icon: FileText, label: "PDF Tools", color: "from-blue-600/80 to-cyan-700/80", glow: "shadow-blue-600/20" },
                    { icon: Megaphone, label: "Ad Creative", color: "from-emerald-600/80 to-teal-700/80", glow: "shadow-emerald-600/20" },
                  ].map((card, i) => (
                    <div
                      key={card.label}
                      className={`glass rounded-2xl p-4 sm:p-6 text-center shadow-lg ${card.glow} animate-float`}
                      style={{ animationDelay: `${i * 0.4}s` }}
                    >
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-2 sm:mb-3`}>
                        <card.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-zinc-300">{card.label}</p>
                    </div>
                  ))}
                </div>
                {/* Decorative gradient line below cards */}
                <div className="mt-6 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
              </div>
            </Reveal3D>
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section className="border-y border-zinc-800/80 bg-zinc-900/50 relative">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 100} direction="up">
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.value >= 1000 ? (
                      <CountUp
                        end={stat.value >= 1000000 ? stat.value / 1000000 : stat.value / 1000}
                        suffix={stat.value >= 1000000 ? `M${stat.suffix}` : `K${stat.suffix}`}
                        className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent"
                      />
                    ) : (
                      <CountUp
                        end={stat.value}
                        suffix={stat.suffix}
                        className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent"
                      />
                    )}
                  </div>
                  <div className="text-sm text-zinc-500 mt-1">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-sm font-medium text-violet-400 tracking-wider uppercase mb-3">
                Our Services
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold mb-4">
                Three Powerful Services, One Platform
              </h2>
              <p className="text-zinc-400 max-w-xl mx-auto text-lg">
                Everything you need to create, transform, and grow — powered by
                cutting-edge AI.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 150} direction="up">
                <TiltCard
                  className={`group relative rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 ${service.borderHover} ${service.shadowHover} transition-all duration-500`}
                >
                  <Link href={service.href} className="block">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                      {service.description}
                    </p>
                    <ul className="space-y-2.5 mb-6">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-sm text-zinc-400">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-2 text-sm font-medium text-violet-400 group-hover:text-violet-300 transition-colors">
                      Try it now
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 3D SHOWCASE DIVIDER ========== */}
      <ParallaxSection speed={0.2} className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 noise-overlay" />
        <div className="relative max-w-5xl mx-auto px-4 text-center z-10">
          <Reveal3D rotateX={10} rotateY={-5}>
            <div className="glass rounded-3xl p-10 sm:p-16 shimmer-line">
              <Reveal delay={200}>
                <p className="text-sm font-medium text-blue-400 tracking-wider uppercase mb-4">
                  How it works
                </p>
              </Reveal>
              <Reveal delay={350}>
                <h2 className="text-3xl sm:text-4xl font-bold mb-8">
                  Describe → Generate → Export
                </h2>
              </Reveal>
              <div className="grid sm:grid-cols-3 gap-6 sm:gap-10">
                {[
                  { step: "01", title: "Describe", text: "Tell the AI what you need in plain English." },
                  { step: "02", title: "Generate", text: "AI creates production-ready output in seconds." },
                  { step: "03", title: "Export", text: "Download, publish, or integrate anywhere." },
                ].map((s, i) => (
                  <Reveal key={s.step} delay={500 + i * 150} direction="up">
                    <div className="text-center">
                      <div className="text-4xl font-black bg-gradient-to-b from-white/20 to-white/5 bg-clip-text text-transparent mb-2">
                        {s.step}
                      </div>
                      <h3 className="text-lg font-semibold mb-1">{s.title}</h3>
                      <p className="text-sm text-zinc-500">{s.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal3D>
        </div>
      </ParallaxSection>

      {/* ========== WHY AIFORGE ========== */}
      <section className="border-t border-zinc-800/80 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-sm font-medium text-emerald-400 tracking-wider uppercase mb-3">
                Why choose us
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold mb-4">Why AIForge?</h2>
              <p className="text-zinc-400 max-w-xl mx-auto text-lg">
                Stop juggling multiple tools and subscriptions. Get everything in one place.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reasons.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} direction="up">
                <TiltCard
                  maxTilt={5}
                  className={`flex gap-4 p-6 rounded-2xl border border-zinc-800 bg-gradient-to-br ${item.gradient} backdrop-blur-sm transition-all duration-300 hover:border-zinc-700`}
                >
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-zinc-800/80 flex items-center justify-center">
                    <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 z-10">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-sm font-medium text-amber-400 tracking-wider uppercase mb-3">
                Testimonials
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold mb-4">
                Loved by Creators & Teams
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 150} direction="up">
                <TiltCard
                  maxTilt={4}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 transition-all duration-300 hover:border-zinc-700"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-zinc-300 leading-relaxed mb-6 text-sm">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <Reveal3D rotateX={8} scale={0.95}>
          <div className="relative rounded-3xl overflow-hidden border border-zinc-800">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/25 via-blue-600/20 to-emerald-600/15" />
            <div className="absolute inset-0 noise-overlay" />
            {/* Animated orbs inside CTA */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-[80px] animate-orb-2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] animate-orb-1" />

            <div className="relative text-center py-20 px-8 z-10">
              <Reveal delay={100}>
                <h2 className="text-3xl sm:text-5xl font-bold mb-5">
                  Ready to supercharge your workflow?
                </h2>
              </Reveal>
              <Reveal delay={250}>
                <p className="text-zinc-400 max-w-lg mx-auto mb-10 text-lg">
                  Join thousands of creators, marketers, and businesses using AIForge
                  to build faster and smarter.
                </p>
              </Reveal>
              <Reveal delay={400}>
                <Link
                  href="/pricing"
                  className="group inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all shadow-lg shadow-violet-600/20 hover:shadow-violet-600/40 hover:scale-[1.03] active:scale-[0.97]"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Reveal>
            </div>
          </div>
        </Reveal3D>
      </section>
    </div>
  );
}
