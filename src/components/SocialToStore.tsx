"use client";

import { motion } from "framer-motion";
import {
  X,
  Check,
  MessageCircle,
  Zap,
  ArrowRight,
} from "lucide-react";
import {
  FadeIn,
  APPLE_EASE,
  InstagramIcon,
  FacebookIcon,
} from "./Motion";

const oldWay = [
  "Replying “Price please?” & “Is L available?” at 1:30 AM",
  "Sending bank account numbers in DMs & losing deposit slips",
  "Double-selling the last item while updating a notebook",
  "Typing 30 courier waybills by hand every evening",
  "Losing Rs. 450 per fake Cash on Delivery return",
];

const koopiWay = [
  "One clean koopi.lk/yourbrand link for IG bio, Stories & FB",
  "Shoppers pick sizes, pay via PayHere/Koko/Bank Slip or COD",
  "Real-time inventory locks the moment an order is placed",
  "1-click Koombiyo, Domex & PromptXP waybill generation",
  "SMS OTP verification stops fake COD orders before dispatch",
];

export function SocialToStore() {
  return (
    <section
      id="social"
      className="py-24 sm:py-32 bg-[#F5F5F7] border-y border-black/[0.05]"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <FadeIn className="max-w-[680px]">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#007A55]">
            Built for IG &amp; FB Sellers
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[48px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#1D1D1F]">
            Keep the followers.
            <br />
            <span className="text-[#6E6E73]">Ditch the DM chaos.</span>
          </h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-[#6E6E73]">
            Whether you sell thrift fashion on Instagram, homemade cakes on
            Facebook, or Ceylon spices on WhatsApp — Koopi turns every scroll
            into a smooth, trusted checkout.
          </p>
        </FadeIn>

        {/* Channel pills */}
        <FadeIn delay={0.08} className="mt-8 flex flex-wrap items-center gap-2.5">
          {[
            { icon: InstagramIcon, label: "Instagram Bio & Story Links" },
            { icon: FacebookIcon, label: "Facebook Page & Post Sync" },
            { icon: MessageCircle, label: "WhatsApp Order Confirmations" },
            { icon: Zap, label: "Loads in < 0.8s on 4G" },
          ].map((pill) => {
            const Icon = pill.icon;
            return (
              <span
                key={pill.label}
                className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white px-4 py-2 text-[13px] font-medium text-[#1D1D1F] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <Icon className="h-3.5 w-3.5 text-[#007A55]" />
                {pill.label}
              </span>
            );
          })}
        </FadeIn>

        {/* Side-by-side Comparison */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Old DM Way */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: APPLE_EASE }}
            className="rounded-[28px] border border-black/[0.07] bg-white/75 p-7 sm:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-black/[0.05] px-3 py-1 text-[12px] font-semibold text-[#6E6E73]">
                Before Koopi
              </span>
              <span className="text-[12.5px] font-medium text-[#86868B]">
                Manual DM selling
              </span>
            </div>
            <h3 className="mt-5 text-[23px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
              Hours lost in inbox messages
            </h3>
            <ul className="mt-6 space-y-4">
              {oldWay.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-snug text-[#6E6E73]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-600">
                    <X className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* With Koopi */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: APPLE_EASE }}
            className="relative overflow-hidden rounded-[28px] border border-[#007A55]/20 bg-white p-7 sm:p-9 shadow-[0_24px_60px_-20px_rgba(0,122,85,0.16)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#007A55]/[0.07] blur-3xl"
            />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#007A55]/10 px-3 py-1 text-[12px] font-semibold text-[#007A55]">
                With Koopi
              </span>
              <span className="text-[12.5px] font-medium text-[#007A55]">
                Automated 24/7 storefront
              </span>
            </div>
            <h3 className="relative mt-5 text-[23px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
              Wake up to paid, packed-ready orders
            </h3>
            <ul className="relative mt-6 space-y-4">
              {koopiWay.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-snug text-[#1D1D1F]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#007A55] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-7 pt-5 border-t border-black/[0.06] flex items-center justify-between text-[13.5px]">
              <span className="text-[#6E6E73]">
                Works seamlessly with your existing IG &amp; FB pages
              </span>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1 font-semibold text-[#007A55] hover:underline shrink-0 ml-3"
              >
                See plans <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
