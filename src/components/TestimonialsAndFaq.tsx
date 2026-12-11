"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FadeIn, APPLE_EASE } from "./Motion";

const stories = [
  {
    quote:
      "We used to spend 3 hours every night replying to Instagram DMs and writing courier slips by hand. With Koopi, customers order while we sleep and Koombiyo picks up in the morning.",
    name: "Dilini Jayawardena",
    role: "Founder, Ceylon Linen Co. · Colombo 03",
    initials: "DJ",
  },
  {
    quote:
      "Paying $39 USD a month on Shopify plus card fees was killing our margins. Koopi costs a fraction in LKR, and the fake-order COD OTP shield paid for itself in the first week.",
    name: "Rashid Haleem",
    role: "Co-founder, Colombo Archive · Nugegoda",
    initials: "RH",
  },
  {
    quote:
      "Most of our cake orders come from Facebook & WhatsApp. Letting customers upload their bank transfer slip directly at checkout completely stopped lost payments.",
    name: "Shanika Wijesinghe",
    role: "Owner, Kandy Butter Bakehouse · Kandy",
    initials: "SW",
  },
];

const faqs = [
  {
    q: "Do I need a Business Registration (BR) to start on Koopi?",
    a: "No! You can launch your store immediately on the Free Starter plan with Cash on Delivery and Bank Transfer slip uploads — no BR required. When you’re ready to enable PayHere or Koko installments later, our team guides you step-by-step.",
  },
  {
    q: "How does Cash on Delivery (COD) fake-order protection work?",
    a: "When a buyer chooses Cash on Delivery, Koopi sends a quick 4-digit SMS OTP to verify their Sri Lankan mobile number. You can also see delivery reliability badges before dispatching via Koombiyo, Domex, or PromptXP.",
  },
  {
    q: "Can I link my existing Instagram & Facebook business pages?",
    a: "Yes. Drop your clean koopi.lk/yourbrand link into your Instagram bio, Story stickers, and Facebook posts, and auto-sync your product catalog so stock updates everywhere in real time.",
  },
  {
    q: "Can I use my own .lk or .com domain name?",
    a: "Absolutely. Every store starts with a free koopi.lk/yourbrand address, and on Growth or Scale plans you can connect your own custom domain (like yourbrand.lk) in two clicks with free SSL included.",
  },
  {
    q: "Do I need an international USD credit card to pay for Koopi?",
    a: "Never. All Koopi plans are priced and billed in Sri Lankan Rupees (LKR). Pay comfortably using any local debit/credit card, LankaQR, or direct bank transfer.",
  },
];

export function TestimonialsAndFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Merchant Stories */}
        <FadeIn className="max-w-[620px]">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#007A55]">
            Built With Local Founders
          </p>
          <h2 className="mt-3 text-[34px] sm:text-[46px] font-semibold tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
            Loved by Sri Lankan sellers from Colombo to Kandy.
          </h2>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {stories.map((story, idx) => (
            <motion.figure
              key={story.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: APPLE_EASE,
              }}
              className="flex flex-col justify-between rounded-[26px] border border-black/[0.07] bg-[#F5F5F7]/75 p-7"
            >
              <blockquote className="text-[15.5px] leading-[1.6] text-[#1D1D1F]">
                “{story.quote}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 pt-4 border-t border-black/[0.06]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1D1D1F] text-[12.5px] font-semibold text-white">
                  {story.initials}
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-[#1D1D1F]">
                    {story.name}
                  </p>
                  <p className="text-[12.5px] text-[#6E6E73]">{story.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* FAQ Section */}
        <div
          id="faq"
          className="mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <FadeIn className="lg:col-span-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#007A55]">
              Questions
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-semibold tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
              Everything you need to know.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#6E6E73]">
              Have a specific question about couriers, PayHere setup, or moving
              your existing catalog? Our Colombo team is on WhatsApp 7 days a
              week.
            </p>
          </FadeIn>

          <div className="lg:col-span-7 divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      {item.q}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: APPLE_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-[15px] leading-[1.65] text-[#6E6E73]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
