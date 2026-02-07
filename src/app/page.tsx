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
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "AI Website Builder",
    description:
      "Describe your dream website and watch AI build it in seconds. Full HTML/CSS/JS generation with live preview, responsive design, and one-click export.",
    href: "/website-builder",
    color: "from-violet-500 to-purple-600",
    glowClass: "glow-purple",
    features: ["Prompt-to-website", "Live preview", "Responsive design", "Export code"],
  },
  {
    icon: FileText,
    title: "PDF Tools",
    description:
      "Complete PDF toolkit powered by AI. Merge, split, compress, convert, and extract data from PDFs with enterprise-grade reliability.",
    href: "/pdf-tools",
    color: "from-blue-500 to-cyan-600",
    glowClass: "glow-blue",
    features: ["Merge & Split", "Compress", "PDF to Word", "Extract text"],
  },
  {
    icon: Megaphone,
    title: "Ad Creative Generator",
    description:
      "Generate scroll-stopping ad creatives for any platform. AI analyzes your brand and creates high-converting visuals with compelling copy.",
    href: "/ad-creative",
    color: "from-emerald-500 to-teal-600",
    glowClass: "glow-green",
    features: ["Multi-platform", "Brand-aware", "A/B variants", "Copy generation"],
  },
];

const stats = [
  { value: "50K+", label: "Websites Built" },
  { value: "2M+", label: "PDFs Processed" },
  { value: "500K+", label: "Ads Created" },
  { value: "99.9%", label: "Uptime" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-700 bg-zinc-800/50 text-sm text-zinc-300 mb-8">
              <Sparkles className="w-4 h-4 text-violet-400" />
              Three AI-powered services, one platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              Build. Transform.{" "}
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
                Create.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
              AI Website Builder, PDF Tools, and Ad Creative Generator — all in one
              powerful platform. No switching between tools, no extra subscriptions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/website-builder"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all flex items-center justify-center gap-2"
              >
                Start Building Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition-all text-center"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-zinc-800 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-zinc-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Three Powerful Services, One Platform
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Everything you need to create, transform, and grow — powered by
            cutting-edge AI.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 hover:border-zinc-700 transition-all"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5`}
              >
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-sm text-zinc-400">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 text-sm font-medium text-violet-400 group-hover:text-violet-300 transition-colors">
                Try it now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why AIForge */}
      <section className="border-t border-zinc-800 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why AIForge?</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Stop juggling multiple tools and subscriptions. Get everything in one place.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "AI-powered processing delivers results in seconds, not minutes. Build a website in 30 seconds, process PDFs instantly.",
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                desc: "Bank-level encryption, SOC2 compliance, and GDPR-ready. Your data stays private and secure.",
              },
              {
                icon: Layers,
                title: "All-in-One Platform",
                desc: "Three services, one subscription, one dashboard. No need to switch between different tools and providers.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 p-6 rounded-xl border border-zinc-800 bg-zinc-900/30"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-violet-600/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="relative rounded-2xl overflow-hidden border border-zinc-800">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-blue-600/20 to-emerald-600/20" />
          <div className="relative text-center py-16 px-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to supercharge your workflow?
            </h2>
            <p className="text-zinc-400 max-w-lg mx-auto mb-8">
              Join thousands of creators, marketers, and businesses using AIForge
              to build faster and smarter.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium hover:from-violet-500 hover:to-blue-500 transition-all"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
