"use client";

import { useState } from "react";
import {
  Globe,
  Wand2,
  Code,
  Eye,
  Download,
  Smartphone,
  Monitor,
  Tablet,
  Loader2,
  Sparkles,
  CheckCircle,
} from "lucide-react";

const templates = [
  { id: "landing", label: "Landing Page", prompt: "A modern SaaS landing page with hero, features, pricing, and CTA sections" },
  { id: "portfolio", label: "Portfolio", prompt: "A creative portfolio website with project gallery, about section, and contact form" },
  { id: "ecommerce", label: "E-commerce", prompt: "A product showcase page with product grid, filters, and shopping cart" },
  { id: "blog", label: "Blog", prompt: "A clean blog layout with featured post, article grid, and sidebar" },
  { id: "restaurant", label: "Restaurant", prompt: "A restaurant website with menu, reservations, location, and photo gallery" },
  { id: "agency", label: "Agency", prompt: "A digital agency website with services, case studies, team section, and testimonials" },
];

const sampleHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated Website</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #0f0f0f; color: #fff; }
    .hero { min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 2rem; background: linear-gradient(135deg, #1a0533 0%, #0a1628 50%, #061a14 100%); }
    .hero-content { max-width: 700px; }
    h1 { font-size: 3rem; margin-bottom: 1rem; background: linear-gradient(to right, #a78bfa, #60a5fa, #34d399); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    p { font-size: 1.2rem; color: #a1a1aa; line-height: 1.6; margin-bottom: 2rem; }
    .btn { display: inline-block; padding: 0.8rem 2rem; border-radius: 0.75rem; background: linear-gradient(to right, #7c3aed, #2563eb); color: white; text-decoration: none; font-weight: 500; }
    .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; padding: 4rem 2rem; max-width: 1000px; margin: 0 auto; }
    .feature { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 1rem; padding: 2rem; }
    .feature h3 { font-size: 1.2rem; margin-bottom: 0.5rem; }
    .feature p { font-size: 0.9rem; color: #71717a; }
  </style>
</head>
<body>
  <div class="hero">
    <div class="hero-content">
      <h1>Your AI-Generated Website</h1>
      <p>This is a preview of what AIForge can build. Describe your ideal website and our AI will generate a complete, responsive site in seconds.</p>
      <a href="#" class="btn">Get Started</a>
    </div>
  </div>
  <div class="features">
    <div class="feature"><h3>AI Powered</h3><p>Describe what you want and AI builds it instantly.</p></div>
    <div class="feature"><h3>Fully Responsive</h3><p>Looks perfect on every device, from mobile to desktop.</p></div>
    <div class="feature"><h3>Export Ready</h3><p>Download clean HTML/CSS/JS code you can host anywhere.</p></div>
  </div>
</body>
</html>`;

export default function WebsiteBuilderPage() {
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [viewMode, setViewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [showCode, setShowCode] = useState(false);
  const [htmlContent] = useState(sampleHTML);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 2500));
    setGenerated(true);
    setGenerating(false);
  };

  const handleTemplateClick = (templatePrompt: string) => {
    setPrompt(templatePrompt);
  };

  const previewWidth =
    viewMode === "desktop" ? "100%" : viewMode === "tablet" ? "768px" : "375px";

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold">AI Website Builder</h1>
          </div>
          <p className="text-zinc-400 max-w-2xl text-lg">
            Describe your ideal website and let AI build it in seconds. Get a fully
            responsive, production-ready website with clean code you can export and host
            anywhere.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Prompt area */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3 text-sm text-zinc-400">
            <Wand2 className="w-4 h-4" />
            Describe your website or pick a template
          </div>

          {/* Template chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => handleTemplateClick(t.prompt)}
                className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800/50 text-sm text-zinc-300 hover:bg-zinc-700 hover:text-white transition-all"
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., A modern portfolio website for a photographer with a dark theme, image gallery, about section, and contact form..."
              className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 resize-none h-24 focus:outline-none focus:border-violet-500 transition-colors"
            />
            <button
              onClick={handleGenerate}
              disabled={generating || !prompt.trim()}
              className="self-end px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-medium hover:from-violet-500 hover:to-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {generating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Building...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate
                </>
              )}
            </button>
          </div>
        </div>

        {/* Preview area */}
        <div className="rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-900/50">
          {/* Toolbar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              {generated && (
                <span className="ml-3 flex items-center gap-1.5 text-xs text-emerald-400">
                  <CheckCircle className="w-3 h-3" />
                  Generated successfully
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-lg border border-zinc-700 p-0.5">
                {[
                  { mode: "desktop" as const, icon: Monitor },
                  { mode: "tablet" as const, icon: Tablet },
                  { mode: "mobile" as const, icon: Smartphone },
                ].map(({ mode, icon: Icon }) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`p-1.5 rounded-md transition-colors ${
                      viewMode === mode
                        ? "bg-violet-600 text-white"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowCode(!showCode)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  showCode
                    ? "bg-violet-600 text-white"
                    : "border border-zinc-700 text-zinc-400 hover:text-white"
                }`}
              >
                {showCode ? <Eye className="w-3.5 h-3.5" /> : <Code className="w-3.5 h-3.5" />}
                {showCode ? "Preview" : "Code"}
              </button>

              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 text-xs text-zinc-400 hover:text-white transition-colors">
                <Download className="w-3.5 h-3.5" />
                Export
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex justify-center bg-zinc-950 p-4 min-h-[500px]">
            {showCode ? (
              <pre className="w-full overflow-auto text-xs text-zinc-300 font-mono p-4 bg-zinc-900 rounded-lg">
                <code>{htmlContent}</code>
              </pre>
            ) : (
              <div
                style={{ width: previewWidth, maxWidth: "100%" }}
                className="transition-all duration-300 bg-white rounded-lg overflow-hidden"
              >
                <iframe
                  srcDoc={htmlContent}
                  className="w-full h-[500px] border-0"
                  title="Website Preview"
                  sandbox="allow-scripts"
                />
              </div>
            )}
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-3 gap-4 mt-10">
          {[
            {
              icon: Wand2,
              title: "Prompt to Website",
              desc: "Just describe what you want. Our AI understands context, style preferences, and industry standards.",
            },
            {
              icon: Code,
              title: "Clean, Exportable Code",
              desc: "Get production-ready HTML, CSS, and JS. Download and host anywhere — no vendor lock-in.",
            },
            {
              icon: Smartphone,
              title: "Responsive by Default",
              desc: "Every generated site is mobile-first and responsive. Preview on desktop, tablet, and mobile.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/30"
            >
              <f.icon className="w-8 h-8 text-violet-400 mb-3" />
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
