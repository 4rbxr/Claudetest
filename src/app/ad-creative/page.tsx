"use client";

import { useState } from "react";
import {
  Megaphone,
  Sparkles,
  Palette,
  Type,
  ImageIcon,
  Loader2,
  Download,
  RefreshCw,
  CheckCircle,
  Layers,
} from "lucide-react";

const platforms = [
  { id: "facebook", label: "Facebook/Instagram", sizes: "1080x1080, 1080x1920" },
  { id: "google", label: "Google Ads", sizes: "300x250, 728x90, 160x600" },
  { id: "twitter", label: "X (Twitter)", sizes: "1200x675, 800x418" },
  { id: "linkedin", label: "LinkedIn", sizes: "1200x627, 1080x1080" },
  { id: "tiktok", label: "TikTok", sizes: "1080x1920" },
  { id: "pinterest", label: "Pinterest", sizes: "1000x1500, 600x900" },
];

const styles = [
  { id: "minimal", label: "Minimal", preview: "bg-gradient-to-br from-zinc-800 to-zinc-900" },
  { id: "bold", label: "Bold & Vibrant", preview: "bg-gradient-to-br from-rose-600 to-orange-500" },
  { id: "professional", label: "Professional", preview: "bg-gradient-to-br from-slate-700 to-blue-900" },
  { id: "playful", label: "Playful", preview: "bg-gradient-to-br from-pink-500 to-violet-600" },
  { id: "luxury", label: "Luxury", preview: "bg-gradient-to-br from-amber-700 to-yellow-600" },
  { id: "tech", label: "Tech/Modern", preview: "bg-gradient-to-br from-cyan-600 to-blue-700" },
];

interface GeneratedAd {
  headline: string;
  subtext: string;
  cta: string;
  style: string;
}

const sampleAds: GeneratedAd[] = [
  {
    headline: "Transform Your Workflow",
    subtext: "AI-powered tools that save you hours every day",
    cta: "Start Free Trial",
    style: "bg-gradient-to-br from-violet-600 to-blue-600",
  },
  {
    headline: "Build Smarter, Not Harder",
    subtext: "Join 50,000+ creators using AI to accelerate growth",
    cta: "Get Started",
    style: "bg-gradient-to-br from-emerald-600 to-teal-600",
  },
  {
    headline: "Your Ideas, Amplified",
    subtext: "From concept to launch in minutes with AI",
    cta: "Try It Free",
    style: "bg-gradient-to-br from-rose-600 to-orange-500",
  },
  {
    headline: "Level Up Your Ads",
    subtext: "Generate high-converting creatives in seconds",
    cta: "Create Now",
    style: "bg-gradient-to-br from-cyan-600 to-blue-700",
  },
];

export default function AdCreativePage() {
  const [brandName, setBrandName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("facebook");
  const [selectedStyle, setSelectedStyle] = useState("minimal");
  const [generating, setGenerating] = useState(false);
  const [ads, setAds] = useState<GeneratedAd[]>([]);

  const handleGenerate = async () => {
    if (!brandName.trim() || !productDesc.trim()) return;
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 2500));
    setAds(sampleAds);
    setGenerating(false);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold">Ad Creative Generator</h1>
          </div>
          <p className="text-zinc-400 max-w-2xl text-lg">
            Generate scroll-stopping ad creatives for any platform. AI analyzes your
            brand and creates high-converting visuals with compelling copy.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Campaign Details
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-zinc-400 mb-1.5">Brand Name</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g., AIForge"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-1.5">
                    Product / Service Description
                  </label>
                  <textarea
                    value={productDesc}
                    onChange={(e) => setProductDesc(e.target.value)}
                    placeholder="Describe your product, target audience, and key selling points..."
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 resize-none h-24 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-1.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Platform
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {platforms.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPlatform(p.id)}
                        className={`text-left px-3 py-2 rounded-lg border text-xs transition-all ${
                          selectedPlatform === p.id
                            ? "border-emerald-500 bg-emerald-500/10 text-white"
                            : "border-zinc-700 text-zinc-400 hover:border-zinc-500"
                        }`}
                      >
                        <div className="font-medium">{p.label}</div>
                        <div className="text-zinc-600 mt-0.5">{p.sizes}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-1.5 flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5" />
                    Visual Style
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {styles.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedStyle(s.id)}
                        className={`p-2 rounded-lg border text-center transition-all ${
                          selectedStyle === s.id
                            ? "border-emerald-500 ring-1 ring-emerald-500"
                            : "border-zinc-700 hover:border-zinc-500"
                        }`}
                      >
                        <div className={`w-full h-8 rounded ${s.preview} mb-1.5`} />
                        <div className="text-xs text-zinc-400">{s.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={generating || !brandName.trim() || !productDesc.trim()}
                  className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-medium hover:from-emerald-500 hover:to-teal-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {generating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Generating Creatives...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Generate Ad Creatives
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Output Panel */}
          <div className="lg:col-span-2">
            {ads.length === 0 && !generating ? (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-16 text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                  <ImageIcon className="w-8 h-8 text-emerald-400/50" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-zinc-400">
                  Your ad creatives will appear here
                </h3>
                <p className="text-sm text-zinc-600 max-w-md mx-auto">
                  Fill in your brand details and click generate. AI will create
                  multiple ad variants with headlines, copy, and visual layouts.
                </p>
              </div>
            ) : generating ? (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-16 text-center">
                <Loader2 className="w-10 h-10 text-emerald-400 animate-spin mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Generating ad creatives...
                </h3>
                <p className="text-sm text-zinc-500">
                  AI is analyzing your brand and creating optimized ad variants
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-sm text-emerald-400">
                    <CheckCircle className="w-4 h-4" />
                    {ads.length} variants generated
                  </div>
                  <button
                    onClick={handleGenerate}
                    className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Regenerate
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {ads.map((ad, i) => (
                    <div
                      key={i}
                      className="group rounded-xl border border-zinc-800 overflow-hidden hover:border-zinc-600 transition-all"
                    >
                      <div
                        className={`${ad.style} p-8 aspect-square flex flex-col items-center justify-center text-center relative`}
                      >
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1.5">
                          <button className="p-1.5 rounded-lg bg-black/30 text-white hover:bg-black/50 transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-white/60 text-xs font-medium tracking-wider uppercase mb-3">
                          {brandName || "Your Brand"}
                        </p>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {ad.headline}
                        </h3>
                        <p className="text-white/70 text-sm mb-6 max-w-xs">
                          {ad.subtext}
                        </p>
                        <span className="inline-block px-5 py-2 rounded-full bg-white text-black text-sm font-semibold">
                          {ad.cta}
                        </span>
                      </div>

                      <div className="p-4 bg-zinc-900">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Variant {i + 1}</p>
                            <p className="text-xs text-zinc-600 flex items-center gap-1 mt-0.5">
                              <Type className="w-3 h-3" />
                              {ad.headline}
                            </p>
                          </div>
                          <button className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
                            Edit
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  <button className="flex-1 px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition-colors flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Download All
                  </button>
                  <button className="px-4 py-2.5 rounded-lg border border-zinc-700 text-zinc-300 text-sm hover:bg-zinc-800 transition-colors">
                    Export to Figma
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
