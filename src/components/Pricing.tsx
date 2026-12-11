"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { FadeIn, APPLE_EASE, APPLE_SPRING } from "./Motion";

interface PricingProps {
  onOpenStart: (prefillHandle?: string) => void;
}

const plans = [
  {
    name: "Starter",
    badge: "Free Forever",
    desc: "Everything an Instagram or Facebook seller needs to launch today.",
    monthly: 0,
    yearly: 0,
    cta: "Start for free",
    highlighted: false,
    features: [
      "Up to 25 products & variants",
      "Free koopi.lk/yourbrand storefront",
      "Cash on Delivery & Bank Slip upload",
      "Instant WhatsApp order alerts",
      "0% platform transaction commission",
      "Mobile-first seller dashboard",
    ],
  },
  {
    name: "Growth",
    badge: "Most Popular",
    desc: "Built for scaling Sri Lankan brands shipping daily islandwide.",
    monthly: 2900,
    yearly: 2300,
    cta: "Start 14-day free trial",
    highlighted: true,
    features: [
      "Unlimited products & collections",
      "Connect your custom .lk or .com domain",
      "PayHere, LankaQR, Koko & Mintpay",
      "1-click Koombiyo, Domex & PromptXP waybills",
      "Fake-order COD SMS OTP verification",
      "Instagram & Facebook Catalog auto-sync",
      "0% platform transaction commission",
    ],
  },
  {
    name: "Scale",
    badge: "For Growing Teams",
    desc: "For high-volume brands, pop-up shops, and multi-staff stores.",
    monthly: 7900,
    yearly: 6300,
    cta: "Talk to our Colombo team",
    highlighted: false,
    features: [
      "Everything in Growth, unlimited",
      "Up to 10 staff accounts with roles",
      "In-store & pop-up market POS sync",
      "WhatsApp abandoned-cart recovery",
      "Advanced district & product analytics",
      "Priority WhatsApp & phone support",
    ],
  },
];

function formatLkr(amount: number) {
  if (amount === 0) return "Rs. 0";
  return `Rs. ${amount.toLocaleString("en-LK")}`;
}

export function Pricing({ onOpenStart }: PricingProps) {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="py-24 sm:py-32 bg-[#F5F5F7] border-y border-black/[0.05]"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-[660px] text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#007A55]">
            Simple LKR Pricing
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[50px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#1D1D1F]">
            Pay in rupees.
            <br />
            <span className="text-[#6E6E73]">Keep 100% of your sales.</span>
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-[#6E6E73]">
            No USD credit card surprises. No 2% commission penalties. Start free
            and upgrade only when your orders take off.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="mt-8 inline-flex items-center rounded-full border border-black/[0.08] bg-white p-1 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`relative rounded-full px-5 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                !annual ? "text-white" : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              {!annual && (
                <motion.span
                  layoutId="pricing-billing-pill"
                  transition={APPLE_SPRING}
                  className="absolute inset-0 rounded-full bg-[#1D1D1F]"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`relative flex items-center gap-1.5 rounded-full px-5 py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                annual ? "text-white" : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              {annual && (
                <motion.span
                  layoutId="pricing-billing-pill"
                  transition={APPLE_SPRING}
                  className="absolute inset-0 rounded-full bg-[#1D1D1F]"
                />
              )}
              <span className="relative z-10">Yearly</span>
              <span
                className={`relative z-10 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                  annual
                    ? "bg-[#00A870] text-white"
                    : "bg-[#007A55]/10 text-[#007A55]"
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </FadeIn>

        {/* Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, idx) => {
            const price = annual ? plan.yearly : plan.monthly;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: APPLE_EASE,
                }}
                className={`relative flex flex-col justify-between rounded-[28px] p-7 sm:p-8 transition-all ${
                  plan.highlighted
                    ? "bg-[#1D1D1F] text-white shadow-[0_28px_70px_-20px_rgba(0,0,0,0.28)] ring-1 ring-black/10"
                    : "bg-white text-[#1D1D1F] border border-black/[0.07] shadow-[0_6px_24px_rgba(0,0,0,0.03)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-[20px] font-semibold tracking-[-0.02em]">
                      {plan.name}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                        plan.highlighted
                          ? "bg-[#00A870]/20 text-[#4ADE80]"
                          : "bg-[#F5F5F7] text-[#6E6E73]"
                      }`}
                    >
                      {plan.highlighted && <Sparkles className="h-3 w-3" />}
                      {plan.badge}
                    </span>
                  </div>

                  <p
                    className={`mt-2.5 text-[14px] leading-relaxed ${
                      plan.highlighted ? "text-white/65" : "text-[#6E6E73]"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <div className="mt-7 flex items-baseline gap-1.5">
                    <motion.span
                      key={`${plan.name}-${annual}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: APPLE_EASE }}
                      className="text-[40px] font-semibold tracking-[-0.035em] tabular-nums"
                    >
                      {formatLkr(price)}
                    </motion.span>
                    <span
                      className={`text-[14px] ${
                        plan.highlighted ? "text-white/55" : "text-[#6E6E73]"
                      }`}
                    >
                      / month
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-[12px] ${
                      plan.highlighted ? "text-white/45" : "text-[#86868B]"
                    }`}
                  >
                    {price === 0
                      ? "No credit card needed · Free forever"
                      : annual
                        ? "Billed annually in LKR · Pay via Card, Bank or LankaQR"
                        : "Billed monthly in LKR · Cancel anytime"}
                  </p>

                  <div
                    className={`my-6 h-px ${
                      plan.highlighted ? "bg-white/10" : "bg-black/[0.06]"
                    }`}
                  />

                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-[14px] ${
                          plan.highlighted
                            ? "text-white/85"
                            : "text-[#1D1D1F]/85"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted
                              ? "text-[#4ADE80]"
                              : "text-[#007A55]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => onOpenStart("")}
                  className={`mt-8 w-full rounded-full py-3.5 text-[14.5px] font-semibold transition-colors cursor-pointer ${
                    plan.highlighted
                      ? "bg-white text-[#1D1D1F] hover:bg-white/90"
                      : "bg-[#1D1D1F] text-white hover:bg-[#323236]"
                  }`}
                >
                  {plan.cta}
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
