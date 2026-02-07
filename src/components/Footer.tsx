import Link from "next/link";
import { Sparkles, Globe, FileText, Megaphone } from "lucide-react";

const footerSections = [
  {
    title: "Services",
    links: [
      { href: "/website-builder", label: "AI Website Builder" },
      { href: "/pdf-tools", label: "PDF Tools" },
      { href: "/ad-creative", label: "Ad Creative" },
    ],
  },
  {
    title: "PDF Tools",
    links: [
      { href: "/pdf-tools?tool=merge", label: "Merge PDF" },
      { href: "/pdf-tools?tool=split", label: "Split PDF" },
      { href: "/pdf-tools?tool=compress", label: "Compress PDF" },
      { href: "/pdf-tools?tool=convert", label: "PDF to Word" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "#", label: "About" },
      { href: "#", label: "Blog" },
      { href: "#", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                AIForge
              </span>
            </Link>
            <p className="text-sm text-zinc-500 mb-4">
              Three powerful AI services in one platform. Build websites, manage PDFs, and create stunning ad creatives.
            </p>
            <div className="flex gap-3">
              <Globe className="w-5 h-5 text-violet-400" />
              <FileText className="w-5 h-5 text-blue-400" />
              <Megaphone className="w-5 h-5 text-emerald-400" />
            </div>
          </div>

          {/* Link sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-white mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-zinc-600">
            &copy; {new Date().getFullYear()} AIForge. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-zinc-600">
            <Link href="#" className="hover:text-zinc-400 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-zinc-400 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-zinc-400 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
