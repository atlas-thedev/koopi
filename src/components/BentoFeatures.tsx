"use client";

import { motion } from "framer-motion";
import {
  CreditCard,
  Truck,
  ShieldCheck,
  Smartphone,
  Percent,
  MessageSquare,
  Check,
  Upload,
} from "lucide-react";
import { FadeIn, APPLE_EASE } from "./Motion";

export function BentoFeatures() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <FadeIn className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#007A55]">
            Everything Built In
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[50px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#1D1D1F]">
            Global commerce power.
            <br />
            <span className="text-[#6E6E73]">Local Sri Lankan soul.</span>
          </h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-[#6E6E73]">
            Shopify was built for US credit cards and USPS. Koopi is engineered
            from day one for how Sri Lankans actually browse, trust, pay, and
            receive parcels.
          </p>
        </FadeIn>

        {/* Apple-style Bento Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-6 gap-5">
          {/* Card 1: Sri Lankan Payments (Large - 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: APPLE_EASE }}
            className="md:col-span-4 rounded-[28px] border border-black/[0.07] bg-[#F5F5F7] p-7 sm:p-9 flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#1D1D1F] shadow-xs">
                <CreditCard className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-[24px] sm:text-[27px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                Accept every way Sri Lankans pay.
              </h3>
              <p className="mt-2.5 max-w-[480px] text-[15px] leading-relaxed text-[#6E6E73]">
                Cash on Delivery, instant Bank Transfer slip uploads, PayHere,
                LankaQR, Koko &amp; Mintpay installments — activate any method
                with one toggle.
              </p>
            </div>

            {/* Payment visual chips */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                {
                  title: "Cash on Delivery",
                  sub: "OTP protected",
                  badge: "Active",
                },
                {
                  title: "PayHere & Cards",
                  sub: "Visa · Mastercard",
                  badge: "Instant LKR",
                },
                {
                  title: "Koko / Mintpay",
                  sub: "3× interest-free",
                  badge: "+28% AOV",
                },
                {
                  title: "Bank Slip Upload",
                  sub: "BOC · ComBank · Sampath",
                  badge: "Auto-match",
                },
                {
                  title: "LankaQR",
                  sub: "Scan & pay zero fee",
                  badge: "Direct",
                },
                {
                  title: "Genie & FriMi",
                  sub: "Mobile wallets",
                  badge: "1-Tap",
                },
              ].map((method) => (
                <div
                  key={method.title}
                  className="rounded-2xl border border-black/[0.05] bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.025)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[12.5px] font-semibold text-[#1D1D1F]">
                      {method.title}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#6E6E73]">{method.sub}</p>
                  <span className="mt-2.5 inline-block rounded-full bg-[#007A55]/10 px-2 py-0.5 text-[10px] font-semibold text-[#007A55]">
                    {method.badge}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Zero Commission (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.08, ease: APPLE_EASE }}
            className="md:col-span-2 rounded-[28px] border border-black/[0.07] bg-[#1D1D1F] p-7 sm:p-9 text-white flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-[#4ADE80]">
                <Percent className="h-5 w-5" />
              </div>
              <p className="mt-6 text-[56px] sm:text-[64px] font-semibold tracking-[-0.04em] leading-none tabular-nums">
                0<span className="text-[#4ADE80]">%</span>
              </p>
              <h3 className="mt-3 text-[21px] font-semibold tracking-[-0.02em]">
                Platform commission.
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/65">
                Unlike platforms that take a cut of every order in USD, you keep
                100% of your revenue. Pay a simple flat fee in LKR.
              </p>
            </div>
            <div className="mt-8 rounded-2xl bg-white/[0.07] p-4 border border-white/[0.08]">
              <div className="flex items-center justify-between text-[12px] text-white/60">
                <span>Shopify Basic (USD)</span>
                <span className="line-through tabular-nums">~Rs. 11,900/mo</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[13.5px] font-semibold text-white">
                <span>Koopi Growth (LKR)</span>
                <span className="text-[#4ADE80] tabular-nums">Rs. 2,900/mo</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Islandwide Couriers (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.06, ease: APPLE_EASE }}
            className="md:col-span-3 rounded-[28px] border border-black/[0.07] bg-[#F5F5F7] p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#1D1D1F] shadow-xs">
                <Truck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-[23px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                1-click islandwide courier sync.
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#6E6E73]">
                Auto-calculate Colombo, Suburb &amp; Outstation delivery rates.
                Generate bulk waybills and send live tracking links straight to
                your buyer’s WhatsApp.
              </p>
            </div>

            <div className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4 space-y-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
              {[
                { zone: "Colombo 01–15 (Same-Day)", rate: "Rs. 300", courier: "PickMe / Rider" },
                { zone: "Western Suburbs", rate: "Rs. 350", courier: "Koombiyo · Domex" },
                { zone: "Outstation (25 Districts)", rate: "Rs. 450", courier: "PromptXP · Grasshoppers" },
              ].map((row) => (
                <div
                  key={row.zone}
                  className="flex items-center justify-between rounded-xl bg-[#FBFBFD] px-3.5 py-2.5 text-[12.5px]"
                >
                  <div>
                    <p className="font-semibold text-[#1D1D1F]">{row.zone}</p>
                    <p className="text-[11px] text-[#6E6E73]">{row.courier}</p>
                  </div>
                  <span className="font-semibold tabular-nums text-[#007A55]">
                    {row.rate}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Fake COD Shield + Bank Slip (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.12, ease: APPLE_EASE }}
            className="md:col-span-3 rounded-[28px] border border-black/[0.07] bg-[#F5F5F7] p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#007A55] shadow-xs">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-[23px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                Fake-order COD shield.
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#6E6E73]">
                Cut return losses by up to 74%. Require quick SMS OTP
                confirmation for Cash on Delivery and flag repeat non-pickup
                numbers automatically.
              </p>
            </div>

            <div className="mt-7 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#007A55]/10 text-[#007A55]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[13px] font-semibold text-[#1D1D1F]">
                    +94 77 ••• 4821 Verified
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  98% Delivery Score
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[12px]">
                <div className="flex items-center gap-2 text-[#1D1D1F]">
                  <Upload className="h-3.5 w-3.5 text-[#007A55]" />
                  <span>Bank slip attached · ComBank Ref #8821</span>
                </div>
                <span className="font-semibold text-[#007A55]">Verified</span>
              </div>
            </div>
          </motion.div>

          {/* Card 5: Mobile-first Admin (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.08, ease: APPLE_EASE }}
            className="md:col-span-3 rounded-[28px] border border-black/[0.07] bg-white p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#1D1D1F]">
              <Smartphone className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
              Run your whole shop from your phone.
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#6E6E73]">
              Snap a product photo, set sizes and LKR price, and publish in 20
              seconds — no laptop needed. Built for founders packing orders on
              the move.
            </p>
          </motion.div>

          {/* Card 6: WhatsApp & Multilingual (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.12, ease: APPLE_EASE }}
            className="md:col-span-3 rounded-[28px] border border-black/[0.07] bg-white p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#007A55]">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
              WhatsApp receipts &amp; trilingual ready.
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#6E6E73]">
              Every order pings you and your customer on WhatsApp with tracking
              updates. Present your store in English, සිංහල, or தமிழ்.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
