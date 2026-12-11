"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight, Sparkles } from "lucide-react";
import { APPLE_EASE, KoopiLogo } from "./Motion";

interface StartModalProps {
  open: boolean;
  initialHandle: string;
  onClose: () => void;
}

const channels = ["Instagram", "Facebook", "WhatsApp", "Physical Shop"];

export function StartModal({ open, initialHandle, onClose }: StartModalProps) {
  const [storeHandle, setStoreHandle] = useState(initialHandle);
  const [contact, setContact] = useState("");
  const [selectedChannel, setSelectedChannel] = useState("Instagram");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const clean = storeHandle
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 24);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="koopi-start-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.32, ease: APPLE_EASE }}
            className="relative z-10 w-full max-w-[460px] rounded-[28px] border border-black/[0.08] bg-white p-7 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.22)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {!submitted ? (
              <div>
                <KoopiLogo size="sm" />
                <h3
                  id="koopi-start-title"
                  className="mt-5 text-[24px] font-semibold tracking-[-0.03em] text-[#1D1D1F]"
                >
                  Claim your free Koopi store
                </h3>
                <p className="mt-1.5 text-[14.5px] text-[#6E6E73]">
                  Reserve your link and start selling in LKR in under 5 minutes.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#1D1D1F] mb-1.5">
                      Your store link
                    </label>
                    <div className="flex items-center rounded-2xl border border-black/[0.12] bg-[#FBFBFD] px-3.5 py-2.5 focus-within:border-[#007A55]">
                      <span className="text-[14.5px] font-medium text-[#6E6E73] select-none">
                        koopi.lk/
                      </span>
                      <input
                        type="text"
                        value={storeHandle}
                        onChange={(e) => setStoreHandle(e.target.value)}
                        placeholder="yourbrand"
                        className="w-full bg-transparent text-[14.5px] font-medium text-[#1D1D1F] placeholder:text-[#A1A1A6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#1D1D1F] mb-1.5">
                      WhatsApp number or email
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="077 123 4567 or hello@yourbrand.lk"
                      className="w-full rounded-2xl border border-black/[0.12] bg-[#FBFBFD] px-3.5 py-2.5 text-[14.5px] text-[#1D1D1F] placeholder:text-[#A1A1A6] focus:border-[#007A55] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#1D1D1F] mb-1.5">
                      Where do you sell most today?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {channels.map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => setSelectedChannel(ch)}
                          className={`rounded-xl border px-3 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                            selectedChannel === ch
                              ? "border-[#007A55] bg-[#007A55]/10 text-[#007A55]"
                              : "border-black/[0.08] bg-white text-[#6E6E73] hover:text-[#1D1D1F]"
                          }`}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1D1D1F] py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#323236] transition-colors cursor-pointer"
                  >
                    Create my free store
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <p className="mt-4 text-center text-[12px] text-[#86868B]">
                  Rs. 0 Starter plan · 0% commission · No USD card needed
                </p>
              </div>
            ) : (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#007A55]/12 text-[#007A55]">
                  <Check className="h-7 w-7" />
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-semibold text-[#1D1D1F]">
                  <Sparkles className="h-3.5 w-3.5 text-[#007A55]" />
                  koopi.lk/{clean || "yourbrand"} reserved
                </div>
                <h3 className="mt-4 text-[23px] font-semibold tracking-[-0.025em] text-[#1D1D1F]">
                  You’re on the fast track!
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#6E6E73]">
                  We’ve sent your instant setup link for{" "}
                  <span className="font-semibold text-[#1D1D1F]">
                    {selectedChannel}
                  </span>{" "}
                  selling to{" "}
                  <span className="font-semibold text-[#1D1D1F]">{contact}</span>
                  .
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-7 w-full rounded-full bg-[#1D1D1F] py-3 text-[14px] font-semibold text-white hover:bg-[#323236] transition-colors cursor-pointer"
                >
                  Back to Koopi
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
