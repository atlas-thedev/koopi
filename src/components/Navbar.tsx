"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { KoopiLogo, APPLE_EASE } from "./Motion";

interface NavbarProps {
  onOpenStart: (prefillHandle?: string) => void;
}

const navLinks = [
  { label: "Social Selling", href: "#social" },
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onOpenStart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass-nav border-b border-black/[0.06] shadow-[0_1px_12px_rgba(0,0,0,0.03)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-5 sm:px-8">
          <a
            href="#"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007A55] rounded-lg"
            aria-label="Koopi Home"
          >
            <KoopiLogo size="sm" />
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-medium text-[#1D1D1F]/75 hover:text-[#1D1D1F] transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenStart("")}
              className="text-[14px] font-medium text-[#1D1D1F]/80 hover:text-[#1D1D1F] px-3 py-2 transition-colors cursor-pointer"
            >
              Log in
            </button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenStart("")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4.5 py-2 text-[13.5px] font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] hover:bg-[#323236] transition-colors cursor-pointer"
            >
              Start for free
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
            </motion.button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-black/[0.05] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: APPLE_EASE }}
            className="fixed inset-x-0 top-16 z-40 glass-nav border-b border-black/[0.08] px-6 py-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[17px] font-medium text-[#1D1D1F] py-1"
                >
                  {item.label}
                </a>
              ))}
              <div className="h-px bg-black/[0.08] my-1" />
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenStart("");
                }}
                className="w-full rounded-full bg-[#1D1D1F] py-3 text-[15px] font-medium text-white cursor-pointer"
              >
                Start for free — Rs. 0
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
