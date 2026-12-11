"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import { FadeIn, KoopiLogo } from "./Motion";

interface FinalCtaAndFooterProps {
  onOpenStart: (prefillHandle?: string) => void;
}

const footerCols = [
  {
    title: "Product",
    links: [
      { label: "Online Storefront", href: "#showcase" },
      { label: "IG & FB Social Selling", href: "#social" },
      { label: "Sri Lankan Payments", href: "#features" },
      { label: "Islandwide Couriers", href: "#features" },
      { label: "LKR Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Integrations",
    links: [
      { label: "PayHere & LankaQR", href: "#features" },
      { label: "Koko & Mintpay", href: "#features" },
      { label: "Koombiyo & Domex", href: "#features" },
      { label: "Instagram Shopping", href: "#social" },
      { label: "WhatsApp Business", href: "#social" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Seller Playbook (SL)", href: "#faq" },
      { label: "COD Fraud Guide", href: "#faq" },
      { label: "Compare vs. Shopify", href: "#pricing" },
      { label: "Help Center", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Koopi", href: "#" },
      { label: "Colombo HQ", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Privacy & Terms", href: "#" },
    ],
  },
];

export function FinalCtaAndFooter({ onOpenStart }: FinalCtaAndFooterProps) {
  return (
    <>
      {/* Bold Apple-Style Final CTA */}
      <section className="px-5 sm:px-8 pb-20 bg-white">
        <FadeIn className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[36px] bg-[#09090B] px-7 py-16 sm:px-14 sm:py-24 text-center text-white shadow-[0_32px_90px_-24px_rgba(0,0,0,0.35)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[340px] w-[720px] rounded-full blur-3xl opacity-35"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0, 179, 126, 0.5), transparent 70%)",
            }}
          />

          <div className="relative mx-auto max-w-[660px]">
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
              Ready in 5 Minutes
            </p>
            <h2 className="mt-4 text-[36px] sm:text-[56px] font-semibold tracking-[-0.04em] leading-[1.04]">
              Build the Sri Lankan brand you’ve been dreaming of.
            </h2>
            <p className="mx-auto mt-5 max-w-[500px] text-[16.5px] leading-relaxed text-white/65">
              Start free today. No USD card, no 2% fees, no coding. Just your
              products, your link, and orders rolling in.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenStart("")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-[#09090B] hover:bg-white/90 transition-colors cursor-pointer"
              >
                Claim your koopi.lk link
                <ArrowRight className="h-4 w-4" />
              </motion.button>
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-7 py-3.5 text-[15px] font-medium text-white hover:bg-white/[0.12] transition-colors"
              >
                Explore LKR plans
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-black/[0.07] bg-[#FBFBFD] pt-16 pb-12">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-10 pb-14 border-b border-black/[0.07]">
            <div className="col-span-2">
              <KoopiLogo />
              <p className="mt-4 max-w-[260px] text-[14px] leading-relaxed text-[#6E6E73]">
                The modern commerce platform engineered for Sri Lankan
                businesses and Instagram &amp; Facebook brands.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F]">
                <Globe className="h-3.5 w-3.5 text-[#007A55]" />
                <span>Sri Lanka (LKR) · EN · සිංහල · தமிழ்</span>
              </div>
            </div>

            {footerCols.map((col) => (
              <div key={col.title}>
                <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#1D1D1F]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13.5px] text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#86868B]">
            <p>© 2026 Koopi Commerce (Pvt) Ltd. Made with care in Sri Lanka.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-[#1D1D1F] transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-[#1D1D1F] transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-[#1D1D1F] transition-colors">
                Status: All Systems Operational
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
