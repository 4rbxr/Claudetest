"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Globe,
  FileText,
  Megaphone,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const navLinks = [
  { href: "/website-builder", label: "Website Builder", icon: Globe, color: "text-violet-400" },
  { href: "/pdf-tools", label: "PDF Tools", icon: FileText, color: "text-blue-400" },
  { href: "/ad-creative", label: "Ad Creative", icon: Megaphone, color: "text-emerald-400" },
  { href: "/pricing", label: "Pricing", icon: Sparkles, color: "text-amber-400" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              AIForge
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <link.icon className={`w-4 h-4 ${link.color}`} />
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/pricing"
              className="hidden md:inline-flex px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-medium hover:from-violet-500 hover:to-blue-500 transition-all"
            >
              Get Started Free
            </Link>
            <button
              className="md:hidden p-2 text-zinc-400 hover:text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-zinc-800">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 transition-all"
                onClick={() => setMobileOpen(false)}
              >
                <link.icon className={`w-5 h-5 ${link.color}`} />
                {link.label}
              </Link>
            ))}
            <Link
              href="/pricing"
              className="block mt-2 px-3 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 text-white text-center text-sm font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
