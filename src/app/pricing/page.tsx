import Link from "next/link";
import { CheckCircle, Sparkles, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    icon: Sparkles,
    description: "Perfect for trying out the platform",
    color: "from-zinc-600 to-zinc-700",
    features: [
      "5 AI website generations / month",
      "10 PDF operations / month",
      "3 ad creatives / month",
      "Basic templates",
      "Standard export (HTML)",
      "Community support",
    ],
    cta: "Get Started Free",
    ctaStyle:
      "border border-zinc-700 text-zinc-300 hover:bg-zinc-800",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    icon: Zap,
    description: "For creators and small businesses",
    color: "from-violet-600 to-blue-600",
    features: [
      "Unlimited website generations",
      "500 PDF operations / month",
      "100 ad creatives / month",
      "Premium templates",
      "All export formats",
      "Custom branding",
      "Priority support",
      "API access",
    ],
    cta: "Start Pro Trial",
    ctaStyle:
      "bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-500 hover:to-blue-500",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    icon: Crown,
    description: "For teams and agencies",
    color: "from-amber-600 to-orange-600",
    features: [
      "Everything in Pro",
      "Unlimited PDF operations",
      "Unlimited ad creatives",
      "White-label options",
      "Team collaboration (up to 25)",
      "Custom AI model fine-tuning",
      "Dedicated account manager",
      "SLA guarantee (99.9%)",
      "SSO & advanced security",
    ],
    cta: "Contact Sales",
    ctaStyle:
      "border border-zinc-700 text-zinc-300 hover:bg-zinc-800",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-zinc-400 max-w-xl mx-auto text-lg">
            One subscription for all three services. No hidden fees, no surprise
            charges. Start free, upgrade when you need more.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border ${
                plan.popular
                  ? "border-violet-500/50 bg-zinc-900/80"
                  : "border-zinc-800 bg-zinc-900/30"
              } p-8 flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-xs font-medium text-white">
                  Most Popular
                </div>
              )}

              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4`}
              >
                <plan.icon className="w-5 h-5 text-white" />
              </div>

              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-sm text-zinc-500 mt-1 mb-4">
                {plan.description}
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && (
                  <span className="text-zinc-500">{plan.period}</span>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-zinc-300"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="#"
                className={`block text-center px-6 py-3 rounded-xl font-medium transition-all ${plan.ctaStyle}`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Can I use all three services with one subscription?",
                a: "Yes! Every plan includes access to the AI Website Builder, PDF Tools, and Ad Creative Generator. The limits vary by plan.",
              },
              {
                q: "Is there a free trial for Pro?",
                a: "The Starter plan is always free. For Pro, we offer a 14-day free trial with no credit card required.",
              },
              {
                q: "Can I cancel anytime?",
                a: "Absolutely. No long-term contracts, no cancellation fees. Cancel anytime from your dashboard.",
              },
              {
                q: "Do you offer team discounts?",
                a: "Enterprise plans include team collaboration. For larger teams or custom needs, contact our sales team for tailored pricing.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/30"
              >
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
