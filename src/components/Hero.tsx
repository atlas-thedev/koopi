"use client";

import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  ShoppingBag,
  MessageCircle,
  Truck,
  Sparkles,
  ShieldCheck,
  CreditCard,
  MapPin,
  Clock,
} from "lucide-react";
import { APPLE_EASE, APPLE_SPRING, InstagramIcon } from "./Motion";

interface HeroProps {
  onOpenStart: (prefillHandle?: string) => void;
}

type StageTab = "storefront" | "social" | "orders";

const stageTabs: { id: StageTab; label: string; icon: typeof ShoppingBag }[] = [
  { id: "storefront", label: "Storefront", icon: ShoppingBag },
  { id: "social", label: "IG & FB Link", icon: MessageCircle },
  { id: "orders", label: "Orders & Couriers", icon: Truck },
];

const ecosystemPartners = [
  "Cash on Delivery",
  "PayHere",
  "LankaQR",
  "Koko BNPL",
  "Mintpay",
  "Koombiyo Delivery",
  "Domex Express",
  "PromptXP",
  "Grasshoppers",
  "Instagram Shopping",
  "Facebook Catalog",
  "WhatsApp Alerts",
];

export function Hero({ onOpenStart }: HeroProps) {
  const [handle, setHandle] = useState("");
  const [activeTab, setActiveTab] = useState<StageTab>("storefront");
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });

  const stageScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const stageY = useTransform(scrollYProgress, [0, 1], [28, 0]);

  const cleanHandle = handle
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 24);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenStart(cleanHandle);
  };

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      {/* Subtle Apple-like ambient luminance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[640px] w-[1100px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 25%, rgba(0, 122, 85, 0.085) 0%, rgba(245, 245, 247, 0.6) 45%, rgba(255,255,255,0) 75%)",
        }}
      />

      <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: APPLE_EASE }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-3.5 py-1.5 text-[12.5px] font-medium text-[#1D1D1F]/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#00A870] animate-pulse" />
            <span>Built for Sri Lanka</span>
            <span className="text-black/20">•</span>
            <span className="text-[#007A55]">Pay in LKR</span>
            <span className="text-black/20">•</span>
            <span>0% Commission</span>
          </div>
        </motion.div>

        {/* Display Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: APPLE_EASE }}
          className="mx-auto mt-7 max-w-[840px] text-center"
        >
          <h1 className="text-[42px] sm:text-[62px] lg:text-[74px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#1D1D1F]">
            Your brand deserves
            <br />
            <span className="bg-gradient-to-b from-[#1D1D1F] via-[#1D1D1F] to-[#52525B] bg-clip-text text-transparent">
              more than a DM.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-[610px] text-[17px] sm:text-[19.5px] leading-[1.55] tracking-[-0.01em] text-[#6E6E73]">
            Turn your Instagram &amp; Facebook business into a fast, beautiful
            online store in 5 minutes — with Cash on Delivery, PayHere, Koko,
            and islandwide couriers ready out of the box.
          </p>
        </motion.div>

        {/* Claim Store Link Bar */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.16, ease: APPLE_EASE }}
          className="mx-auto mt-9 max-w-[540px]"
        >
          <div className="group flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-[22px] sm:rounded-full border border-black/[0.11] bg-white p-1.5 pl-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 focus-within:border-[#007A55]/50 focus-within:shadow-[0_10px_36px_rgba(0,122,85,0.12)]">
            <div className="flex flex-1 items-center min-w-0 py-1.5 sm:py-0">
              <span className="text-[15px] font-medium text-[#6E6E73] select-none shrink-0">
                koopi.lk/
              </span>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="yourbrand"
                aria-label="Claim your Koopi store handle"
                className="w-full min-w-0 bg-transparent text-[15px] font-medium text-[#1D1D1F] placeholder:text-[#A1A1A6] focus:outline-none"
              />
              {cleanHandle.length >= 3 && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mr-2 hidden sm:inline-flex items-center gap-1 rounded-full bg-[#007A55]/10 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#007A55] shrink-0"
                >
                  <Check className="h-3 w-3" />
                  Available
                </motion.span>
              )}
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-[14.5px] font-medium text-white hover:bg-[#323236] transition-colors shrink-0 cursor-pointer"
            >
              Launch free
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
          <p className="mt-3 text-center text-[12.5px] text-[#6E6E73]">
            Free forever starter plan · No USD card required · Ready in 5 minutes
          </p>
        </motion.form>

        {/* Apple-style Interactive Product Showcase Stage */}
        <motion.div
          ref={stageRef}
          style={{ scale: stageScale, y: stageY }}
          className="mt-14 sm:mt-16"
        >
          {/* Floating Segmented Control */}
          <div className="mb-5 flex justify-center">
            <div className="inline-flex items-center rounded-full border border-black/[0.07] bg-[#F5F5F7] p-1">
              {stageTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#1D1D1F]"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-stage-pill"
                        transition={APPLE_SPRING}
                        className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showcase Canvas Frame */}
          <div className="relative mx-auto max-w-[1040px] rounded-[28px] border border-black/[0.08] bg-[#F5F5F7] p-3 sm:p-5 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.12)]">
            <div className="overflow-hidden rounded-[20px] border border-black/[0.06] bg-white">
              {/* Browser Top Bar */}
              <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FBFBFD] px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
                </div>
                <div className="flex items-center gap-2 rounded-full bg-black/[0.04] px-3.5 py-1 text-[12px] font-medium text-[#6E6E73]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00A870]" />
                  <span>
                    {activeTab === "storefront" &&
                      `koopi.lk/${cleanHandle || "ceylonlinen"}`}
                    {activeTab === "social" &&
                      "instagram.com/ceylonlinen.lk → koopi.lk"}
                    {activeTab === "orders" &&
                      "admin.koopi.lk/orders · Live Colombo Sync"}
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-[11.5px] font-medium text-[#007A55]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Live Preview</span>
                </div>
              </div>

              {/* Dynamic Tab Views */}
              <div className="min-h-[420px] sm:min-h-[450px] p-5 sm:p-8 bg-white">
                <AnimatePresence mode="wait">
                  {activeTab === "storefront" && (
                    <motion.div
                      key="storefront"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: APPLE_EASE }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                    >
                      {/* Storefront Product Cards */}
                      <div className="lg:col-span-8">
                        <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#007A55]">
                              {cleanHandle
                                ? cleanHandle.toUpperCase()
                                : "CEYLON LINEN CO."}
                            </p>
                            <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                              Monsoon Resort Drop ’26
                            </h3>
                          </div>
                          <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium text-[#1D1D1F]">
                            Islandwide Delivery · 24–48h
                          </span>
                        </div>

                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {[
                            {
                              name: "Kandy Oversized Linen Shirt",
                              price: "Rs. 6,450",
                              tag: "Best Seller",
                              bg: "from-[#EDE8DF] to-[#DFD7C8]",
                              swatch: "#C6B69C",
                            },
                            {
                              name: "Galle Breeze Wrap Dress",
                              price: "Rs. 8,900",
                              tag: "New Drop",
                              bg: "from-[#E1EBE7] to-[#CCE0D8]",
                              swatch: "#5D8A78",
                            },
                            {
                              name: "Colombo Relaxed Trousers",
                              price: "Rs. 7,200",
                              tag: "Low Stock",
                              bg: "from-[#EAECEF] to-[#D8DDE3]",
                              swatch: "#4A5568",
                            },
                          ].map((product) => (
                            <div
                              key={product.name}
                              className="group rounded-2xl border border-black/[0.06] bg-[#FBFBFD] p-3 transition-all hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                            >
                              <div
                                className={`relative h-36 rounded-xl bg-gradient-to-br ${product.bg} flex items-center justify-center overflow-hidden`}
                              >
                                <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1D1D1F]">
                                  {product.tag}
                                </span>
                                <div className="flex flex-col items-center gap-2">
                                  <div
                                    className="h-14 w-12 rounded-lg shadow-sm border border-white/60 transition-transform duration-500 group-hover:scale-105"
                                    style={{ backgroundColor: product.swatch }}
                                  />
                                  <span className="text-[10px] font-medium text-black/45 tracking-wide uppercase">
                                    100% Handloom
                                  </span>
                                </div>
                              </div>
                              <p className="mt-3 text-[13.5px] font-medium text-[#1D1D1F] leading-snug">
                                {product.name}
                              </p>
                              <div className="mt-2 flex items-center justify-between">
                                <span className="text-[13.5px] font-semibold tabular-nums text-[#1D1D1F]">
                                  {product.price}
                                </span>
                                <span className="rounded-full bg-[#1D1D1F] px-2.5 py-1 text-[11px] font-medium text-white">
                                  + Bag
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Express Sri Lankan Checkout Card */}
                      <div className="lg:col-span-4 rounded-2xl border border-black/[0.07] bg-[#F5F5F7]/70 p-4 sm:p-5">
                        <div className="flex items-center justify-between">
                          <span className="text-[13px] font-semibold text-[#1D1D1F]">
                            Express Checkout
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#007A55]">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            1-Tap SL
                          </span>
                        </div>

                        <div className="mt-4 space-y-2">
                          <div className="flex items-center justify-between rounded-xl border border-[#007A55] bg-white px-3.5 py-2.5 shadow-xs">
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#007A55] text-white">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                              <div>
                                <p className="text-[12.5px] font-semibold text-[#1D1D1F]">
                                  Cash on Delivery
                                </p>
                                <p className="text-[11px] text-[#6E6E73]">
                                  SMS OTP verified · Rs. 350
                                </p>
                              </div>
                            </div>
                            <span className="text-[11px] font-semibold text-[#007A55]">
                              Popular
                            </span>
                          </div>

                          <div className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white/80 px-3.5 py-2.5">
                            <div className="flex items-center gap-2.5">
                              <CreditCard className="h-4 w-4 text-[#6E6E73]" />
                              <div>
                                <p className="text-[12.5px] font-medium text-[#1D1D1F]">
                                  PayHere · LankaQR · Card
                                </p>
                                <p className="text-[11px] text-[#6E6E73]">
                                  Instant settlement in LKR
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white/80 px-3.5 py-2.5">
                            <div className="flex items-center gap-2.5">
                              <Sparkles className="h-4 w-4 text-[#6E6E73]" />
                              <div>
                                <p className="text-[12.5px] font-medium text-[#1D1D1F]">
                                  Koko · 3 interest-free
                                </p>
                                <p className="text-[11px] text-[#6E6E73]">
                                  3 × Rs. 2,150 / month
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-black/[0.07] flex items-center justify-between text-[13px]">
                          <span className="text-[#6E6E73]">Total (Colombo 07)</span>
                          <span className="font-semibold tabular-nums text-[#1D1D1F]">
                            Rs. 6,800
                          </span>
                        </div>
                        <div className="mt-3 w-full rounded-full bg-[#007A55] py-2.5 text-center text-[13px] font-medium text-white shadow-sm">
                          Place Order · WhatsApp Receipt
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "social" && (
                    <motion.div
                      key="social"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: APPLE_EASE }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
                    >
                      {/* Instagram DM Mock */}
                      <div className="rounded-2xl border border-black/[0.07] bg-[#FBFBFD] p-5">
                        <div className="flex items-center gap-3 pb-3.5 border-b border-black/[0.06]">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
                            <InstagramIcon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-[13.5px] font-semibold text-[#1D1D1F]">
                              @nethmi.perera
                            </p>
                            <p className="text-[11.5px] text-[#6E6E73]">
                              Replied to your Instagram Story
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 space-y-3 text-[13px]">
                          <div className="max-w-[78%] rounded-2xl rounded-tl-md bg-[#F0F0F2] px-3.5 py-2.5 text-[#1D1D1F]">
                            Hi! Price please? Is Medium available for Galle? 🤍
                          </div>
                          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-[#1D1D1F] px-3.5 py-2.5 text-white">
                            <p>
                              Hey Nethmi! Yes, Medium is in stock ✨ Order in 15
                              seconds here (COD &amp; Koko available):
                            </p>
                            <div className="mt-2.5 rounded-xl bg-white/12 p-2.5 flex items-center justify-between">
                              <div>
                                <p className="text-[12px] font-semibold text-white">
                                  koopi.lk/ceylonlinen/galle-dress
                                </p>
                                <p className="text-[11px] text-white/70">
                                  Rs. 8,900 · Size M pre-selected
                                </p>
                              </div>
                              <ArrowRight className="h-4 w-4 text-[#4ADE80]" />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Automated Conversion Result */}
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#007A55]/10 px-3 py-1 text-[12px] font-semibold text-[#007A55]">
                          Zero manual spreadsheets
                        </div>
                        <h3 className="text-[24px] font-semibold tracking-[-0.025em] text-[#1D1D1F] leading-tight">
                          Stop typing bank details &amp; chasing addresses in DMs.
                        </h3>
                        <p className="text-[15px] leading-relaxed text-[#6E6E73]">
                          Drop your Koopi link in your IG bio, Stories, or
                          Facebook comments. Buyers pick their size, enter their
                          district, pay or choose COD, and your stock updates
                          automatically.
                        </p>
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div className="rounded-xl border border-black/[0.06] bg-[#F5F5F7]/70 p-3.5">
                            <p className="text-[22px] font-semibold tabular-nums text-[#1D1D1F]">
                              18 sec
                            </p>
                            <p className="text-[12px] text-[#6E6E73]">
                              Average IG-to-order time
                            </p>
                          </div>
                          <div className="rounded-xl border border-black/[0.06] bg-[#F5F5F7]/70 p-3.5">
                            <p className="text-[22px] font-semibold tabular-nums text-[#007A55]">
                              3.2×
                            </p>
                            <p className="text-[12px] text-[#6E6E73]">
                              More orders closed after 10 PM
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "orders" && (
                    <motion.div
                      key="orders"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: APPLE_EASE }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/[0.06]">
                        <div>
                          <h3 className="text-[18px] font-semibold text-[#1D1D1F]">
                            Today’s Orders · Ready to Dispatch
                          </h3>
                          <p className="text-[13px] text-[#6E6E73]">
                            42 orders · Rs. 284,500 gross volume · 1-click
                            waybills
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-[12px] font-medium text-white">
                          <Truck className="h-3.5 w-3.5" />
                          Dispatch 14 via Koombiyo
                        </span>
                      </div>

                      <div className="mt-4 divide-y divide-black/[0.05]">
                        {[
                          {
                            id: "#KP-4821",
                            customer: "Kavindi Silva",
                            city: "Colombo 05",
                            payment: "Koko · Paid",
                            courier: "Same-Day Rider",
                            amount: "Rs. 8,900",
                            status: "Packed",
                            color: "bg-[#007A55]/10 text-[#007A55]",
                          },
                          {
                            id: "#KP-4820",
                            customer: "Tharindu Bandara",
                            city: "Kandy",
                            payment: "COD · OTP Verified",
                            courier: "Koombiyo #KB9921",
                            amount: "Rs. 6,800",
                            status: "Waybill Ready",
                            color: "bg-amber-500/10 text-amber-700",
                          },
                          {
                            id: "#KP-4819",
                            customer: "Fathima Nizar",
                            city: "Galle",
                            payment: "Bank Slip · Verified",
                            courier: "Domex #DM4410",
                            amount: "Rs. 14,350",
                            status: "In Transit",
                            color: "bg-blue-500/10 text-blue-700",
                          },
                          {
                            id: "#KP-4818",
                            customer: "Shehan Fernando",
                            city: "Negombo",
                            payment: "PayHere · Visa",
                            courier: "PromptXP #PX1082",
                            amount: "Rs. 7,550",
                            status: "Delivered",
                            color: "bg-emerald-500/10 text-emerald-700",
                          },
                        ].map((order) => (
                          <div
                            key={order.id}
                            className="grid grid-cols-2 sm:grid-cols-12 items-center gap-2 py-3.5 text-[13px]"
                          >
                            <div className="sm:col-span-3">
                              <p className="font-semibold text-[#1D1D1F]">
                                {order.customer}
                              </p>
                              <p className="text-[11.5px] text-[#6E6E73]">
                                {order.id}
                              </p>
                            </div>
                            <div className="sm:col-span-2 flex items-center gap-1 text-[#6E6E73]">
                              <MapPin className="h-3.5 w-3.5 shrink-0" />
                              <span>{order.city}</span>
                            </div>
                            <div className="sm:col-span-3 text-[#1D1D1F]/80">
                              <p className="font-medium">{order.payment}</p>
                              <p className="text-[11.5px] text-[#6E6E73]">
                                {order.courier}
                              </p>
                            </div>
                            <div className="sm:col-span-2 font-semibold tabular-nums text-[#1D1D1F]">
                              {order.amount}
                            </div>
                            <div className="sm:col-span-2 flex sm:justify-end">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${order.color}`}
                              >
                                <Clock className="h-3 w-3" />
                                {order.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quiet Ecosystem Ticker */}
        <div className="mt-14 pt-6 border-t border-black/[0.06]">
          <p className="text-center text-[12px] font-medium uppercase tracking-[0.14em] text-[#86868B] mb-5">
            Natively connected to Sri Lanka’s commerce ecosystem
          </p>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
            <div className="flex w-max animate-marquee gap-10">
              {[...ecosystemPartners, ...ecosystemPartners].map((partner, i) => (
                <span
                  key={`${partner}-${i}`}
                  className="text-[14.5px] font-semibold tracking-[-0.015em] text-[#1D1D1F]/40 hover:text-[#1D1D1F]/75 transition-colors whitespace-nowrap"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
