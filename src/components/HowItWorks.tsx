"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ImagePlus, Palette, Rocket, ArrowRight, Check } from "lucide-react";
import { FadeIn, APPLE_EASE } from "./Motion";

interface HowItWorksProps {
  onOpenStart: (prefillHandle?: string) => void;
}

const steps = [
  {
    num: "01",
    title: "Add products or pull from Instagram",
    desc: "Upload photos right from your phone gallery, or paste your Instagram posts to auto-create product listings with sizes, variants, and LKR prices.",
    icon: ImagePlus,
    previewTitle: "Quick Product Import",
    previewItems: [
      "12 photos imported from @yourbrand.lk",
      "Sizes S / M / L & stock counts set",
      "Auto-compressed for fast 4G loading",
    ],
  },
  {
    num: "02",
    title: "Make it unmistakably yours",
    desc: "Choose an Apple-clean storefront theme, drop your logo, pick your brand color, and connect your custom .lk or .com domain — or use koopi.lk/yourbrand free.",
    icon: Palette,
    previewTitle: "Live Theme Studio",
    previewItems: [
      "Clean mobile-first product gallery",
      "Custom koopi.lk link or .lk domain",
      "English, සිංහල & தமிழ் storefront labels",
    ],
  },
  {
    num: "03",
    title: "Turn on LKR payments & couriers",
    desc: "Toggle Cash on Delivery, add your bank details for slip uploads, or connect PayHere & Koko. Link Koombiyo or Domex and drop your store link in your bio.",
    icon: Rocket,
    previewTitle: "Ready to Accept Orders",
    previewItems: [
      "COD with SMS OTP shield enabled",
      "PayHere, LankaQR & Bank Slip active",
      "WhatsApp order alerts connected",
    ],
  },
];

export function HowItWorks({ onOpenStart }: HowItWorksProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#007A55]">
              Launch in Minutes
            </p>
            <h2 className="mt-3 text-[34px] sm:text-[48px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#1D1D1F]">
              From side-hustle to storefront in three steps.
            </h2>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpenStart("")}
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-[#1D1D1F] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#323236] transition-colors cursor-pointer"
          >
            Start your store free
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeIndex === idx;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: APPLE_EASE,
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group cursor-pointer rounded-[28px] border p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? "border-[#007A55]/30 bg-[#FBFBFD] shadow-[0_20px_50px_-18px_rgba(0,122,85,0.16)]"
                    : "border-black/[0.07] bg-[#F5F5F7]/65 hover:bg-[#F5F5F7]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] font-semibold text-[#007A55]">
                      {step.num}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-colors ${
                        isSelected
                          ? "bg-[#007A55] text-white"
                          : "bg-white text-[#1D1D1F] shadow-xs"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#6E6E73]">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#86868B]">
                    {step.previewTitle}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {step.previewItems.map((line) => (
                      <li
                        key={line}
                        className="flex items-center gap-2 text-[12.5px] text-[#1D1D1F]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#007A55]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
