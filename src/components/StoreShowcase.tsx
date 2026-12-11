"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, Check, ShoppingBag } from "lucide-react";
import { FadeIn, APPLE_EASE, APPLE_SPRING } from "./Motion";

interface BrandArchetype {
  id: string;
  category: string;
  brand: string;
  handle: string;
  city: string;
  tagline: string;
  accent: string;
  gradient: string;
  metric: string;
  metricLabel: string;
  items: { name: string; price: string; meta: string; tone: string }[];
}

const archetypes: BrandArchetype[] = [
  {
    id: "fashion",
    category: "Fashion & Thrift",
    brand: "Ceylon Linen Co.",
    handle: "koopi.lk/ceylonlinen",
    city: "Colombo 03",
    tagline: "Breathable island resortwear crafted from local handloom.",
    accent: "#4ADE80",
    gradient: "from-[#1A2A24] via-[#131D1A] to-[#0D1011]",
    metric: "+215%",
    metricLabel: "Monthly orders after leaving IG DMs",
    items: [
      {
        name: "Bawa Resort Shirt",
        price: "Rs. 6,800",
        meta: "S · M · L · XL",
        tone: "#C7B8A1",
      },
      {
        name: "Fort Pleated Skirt",
        price: "Rs. 7,450",
        meta: "In stock · 12 left",
        tone: "#7B9E89",
      },
      {
        name: "Mirissa Linen Co-ord",
        price: "Rs. 11,900",
        meta: "Koko: 3 × Rs. 3,967",
        tone: "#D9CFC1",
      },
    ],
  },
  {
    id: "bakery",
    category: "Food & Bakers",
    brand: "Kandy Butter Bakehouse",
    handle: "koopi.lk/kandybutter",
    city: "Kandy & Colombo",
    tagline: "Small-batch sourdough, love cake & celebration boxes.",
    accent: "#FBBF24",
    gradient: "from-[#2A2118] via-[#1C1611] to-[#0E0D0C]",
    metric: "14 hrs",
    metricLabel: "Saved per week on WhatsApp pre-orders",
    items: [
      {
        name: "Ceylon Cinnamon Brioche Box",
        price: "Rs. 3,600",
        meta: "Same-day slot · 2 PM",
        tone: "#D6A15C",
      },
      {
        name: "Spiced Love Cake (500g)",
        price: "Rs. 4,200",
        meta: "Gift wrap included",
        tone: "#A66A38",
      },
      {
        name: "Burnt Basque Cheesecake",
        price: "Rs. 6,900",
        meta: "Pre-order · Bank Slip",
        tone: "#E5C69B",
      },
    ],
  },
  {
    id: "beauty",
    category: "Beauty & Skincare",
    brand: "Ayu Botanics",
    handle: "koopi.lk/ayubotanics",
    city: "Galle Fort",
    tagline: "Cold-pressed Ceylon botanicals for humid tropical skin.",
    accent: "#34D399",
    gradient: "from-[#162722] via-[#111C19] to-[#0C0E0E]",
    metric: "98.4%",
    metricLabel: "Verified COD delivery success rate",
    items: [
      {
        name: "Gotukola Glow Serum",
        price: "Rs. 4,950",
        meta: "30ml · Best seller",
        tone: "#6DA98F",
      },
      {
        name: "Venivel Brightening Clay",
        price: "Rs. 3,400",
        meta: "100g · Organic",
        tone: "#D4B475",
      },
      {
        name: "Night Repair Ritual Set",
        price: "Rs. 9,800",
        meta: "Free islandwide shipping",
        tone: "#3D6B59",
      },
    ],
  },
  {
    id: "streetwear",
    category: "Streetwear & Drops",
    brand: "Colombo Archive",
    handle: "koopi.lk/cmbarchive",
    city: "Nugegoda",
    tagline: "Limited heavyweight graphic tees & custom caps.",
    accent: "#A78BFA",
    gradient: "from-[#1E1B2E] via-[#141320] to-[#0B0B0F]",
    metric: "4 min",
    metricLabel: "Sold out 300-piece drop with zero lag",
    items: [
      {
        name: "Heavyweight Boxy Tee — 04",
        price: "Rs. 4,800",
        meta: "280 GSM · 8 left",
        tone: "#52525B",
      },
      {
        name: "Tuk-Club Embroidered Cap",
        price: "Rs. 3,200",
        meta: "One size · COD ready",
        tone: "#8B5CF6",
      },
      {
        name: "Washed Utility Cargo",
        price: "Rs. 8,500",
        meta: "Koko: 3 × Rs. 2,833",
        tone: "#3F3F46",
      },
    ],
  },
];

interface StoreShowcaseProps {
  onOpenStart: (prefillHandle?: string) => void;
}

export function StoreShowcase({ onOpenStart }: StoreShowcaseProps) {
  const [selectedId, setSelectedId] = useState(archetypes[0].id);
  const current = archetypes.find((a) => a.id === selectedId) ?? archetypes[0];

  return (
    <section
      id="showcase"
      className="relative py-24 sm:py-32 bg-[#09090B] text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dark-grid opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[860px] rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0, 179, 126, 0.35), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
        <FadeIn className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
              Designed to Convert
            </p>
            <h2 className="mt-3 text-[34px] sm:text-[50px] font-semibold tracking-[-0.035em] leading-[1.06]">
              Themes that make your brand look{" "}
              <span className="text-white/50">ten times bigger.</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[15.5px] leading-relaxed text-white/60">
            Zero coding. Zero clunky templates. Pick an editorial layout built
            for mobile shoppers scrolling Instagram in Sri Lanka.
          </p>
        </FadeIn>

        {/* Category Switcher */}
        <div className="mt-10 flex flex-wrap gap-2">
          {archetypes.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`relative rounded-full px-4.5 py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                  active ? "text-[#09090B]" : "text-white/70 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="showcase-tab-pill"
                    transition={APPLE_SPRING}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10">{item.category}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Storefront Canvas */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: APPLE_EASE }}
              className={`rounded-[30px] border border-white/10 bg-gradient-to-br ${current.gradient} p-6 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.45)]`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Brand Story */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-[12px] text-white/80">
                      <Sparkles
                        className="h-3.5 w-3.5"
                        style={{ color: current.accent }}
                      />
                      <span>{current.handle}</span>
                      <span className="text-white/30">·</span>
                      <span>{current.city}</span>
                    </div>

                    <h3 className="mt-5 text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-white">
                      {current.brand}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-white/65">
                      {current.tagline}
                    </p>
                  </div>

                  <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-5">
                    <p
                      className="text-[36px] font-semibold tracking-[-0.03em] tabular-nums"
                      style={{ color: current.accent }}
                    >
                      {current.metric}
                    </p>
                    <p className="mt-1 text-[13.5px] text-white/65">
                      {current.metricLabel}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onOpenStart("")}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#09090B] hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      Use this layout free
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Right Live Store Mock */}
                <div className="lg:col-span-7">
                  <div className="rounded-[24px] border border-white/12 bg-[#111114]/90 p-5 sm:p-6 backdrop-blur-xl">
                    <div className="flex items-center justify-between pb-4 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                          <ShoppingBag className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[14px] font-semibold text-white">
                            {current.brand}
                          </p>
                          <p className="text-[11.5px] text-white/50">
                            Verified Koopi Store · Islandwide Delivery
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-medium text-white/80">
                        LKR (Rs.)
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {current.items.map((prod) => (
                        <div
                          key={prod.name}
                          className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 hover:bg-white/[0.07] transition-colors"
                        >
                          <div className="h-28 rounded-xl bg-white/[0.05] flex items-center justify-center relative overflow-hidden">
                            <div
                              className="h-14 w-14 rounded-2xl shadow-lg border border-white/20"
                              style={{ backgroundColor: prod.tone }}
                            />
                          </div>
                          <p className="mt-3 text-[13px] font-medium text-white leading-snug">
                            {prod.name}
                          </p>
                          <p className="mt-1 text-[11px] text-white/50">
                            {prod.meta}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-[13px] font-semibold tabular-nums text-white">
                              {prod.price}
                            </span>
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#09090B]">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* High-craft Infrastructure Stats (Shopify / BigCommerce proof strip) */}
        <FadeIn
          delay={0.1}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-10"
        >
          {[
            {
              stat: "< 0.6s",
              label: "Mobile page load on Sri Lankan 4G networks",
            },
            {
              stat: "99.99%",
              label: "Uptime engineered for Avurudu & drop-day spikes",
            },
            {
              stat: "+38%",
              label: "Higher conversion vs. manual Instagram DM checkout",
            },
          ].map((item) => (
            <div key={item.stat}>
              <p className="text-[36px] sm:text-[42px] font-semibold tracking-[-0.03em] tabular-nums text-white">
                {item.stat}
              </p>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-white/55">
                {item.label}
              </p>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
