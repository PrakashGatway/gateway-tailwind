"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { getWhatsAppMessage, getWhatsAppTeaser } from "@/lib/whatsapp-message";

const WHATSAPP_NUMBER = "918302092630";
const HOVER_TRANSITION = { type: "tween" as const, duration: 0.32, ease: "easeInOut" as const };

export default function ContactDock() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [showGreeting, setShowGreeting] = useState(true);
  const [contactActive, setContactActive] = useState(false);
  const [whatsappActive, setWhatsappActive] = useState(false);
  const message = getWhatsAppMessage(pathname);
  const teaser = getWhatsAppTeaser(pathname);
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const whatsappExpanded = showGreeting || whatsappActive;
  const pillTransition = reduceMotion
    ? { duration: 0 }
    : { width: HOVER_TRANSITION, boxShadow: HOVER_TRANSITION };

  useEffect(() => {
    setShowGreeting(true);
    const timer = window.setTimeout(() => setShowGreeting(false), 4500);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const handleGetInTouch = () => {
    // These pages do not mount the footer contact form.
    if (pathname === "/thank-you" || pathname.startsWith("/onboarding")) {
      router.push("/contact");
      return;
    }

    window.dispatchEvent(new Event("openFooterModal"));
  };

  return (
    <div className="contact-dock fixed bottom-20 right-3 z-[60] flex flex-row items-end gap-2 sm:bottom-24 sm:flex-col md:bottom-auto md:right-4 md:top-1/2 md:-translate-y-1/2 md:gap-3" aria-label="Contact options">
      <AnimatePresence mode="wait">
        {showGreeting && (
          <motion.div
            key={pathname}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, x: 20, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.96 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 25 }}
            className="pointer-events-none absolute -top-20 right-3 hidden w-52 rounded-2xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 px-4 py-3 text-slate-800 shadow-[0_10px_30px_rgba(15,23,42,0.14)] sm:block md:right-4 md:w-56"
          >
            <p className="text-sm font-bold text-[#128C7E]">Hi! Connect with us 👋</p>
            <p className="mt-1 text-xs leading-5 text-slate-600">{teaser}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        tabIndex={0}
        onClick={handleGetInTouch}
        onMouseEnter={() => setContactActive(true)}
        onMouseLeave={() => setContactActive(false)}
        onFocus={() => setContactActive(true)}
        onBlur={() => setContactActive(false)}
        aria-label="Get in touch with Gateway Abroad"
        initial={{ width: 56 }}
        animate={{
          width: contactActive ? "var(--contact-expanded-width)" : "var(--contact-size)",
          boxShadow: contactActive
            ? "0 12px 32px rgba(183,15,45,0.45)"
            : "0 8px 24px rgba(183,15,45,0.30)",
        }}
        transition={pillTransition}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        className="flex h-11 items-center overflow-hidden rounded-full border border-[#ff8192]/60 bg-gradient-to-br from-[#f64f65] via-[#d7193f] to-[#920b2c] text-white shadow-inner [--contact-size:44px] [--contact-expanded-width:178px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200 md:h-14 md:[--contact-size:56px] md:[--contact-expanded-width:208px]"
      >
        <motion.span
          aria-hidden="true"
          animate={{ scale: contactActive ? 1.1 : 1, rotate: contactActive ? -6 : 0 }}
          transition={reduceMotion ? { duration: 0 } : HOVER_TRANSITION}
          className="flex h-11 w-11 shrink-0 items-center justify-center md:h-14 md:w-14"
        >
          <Mail className="h-5 w-5 md:h-6 md:w-6" strokeWidth={2.2} />
        </motion.span>
        <motion.span
          aria-hidden={!contactActive}
          initial={false}
          animate={{ opacity: contactActive ? 1 : 0, x: contactActive ? 0 : 12 }}
          transition={reduceMotion ? { duration: 0 } : { ...HOVER_TRANSITION, delay: contactActive ? 0.04 : 0 }}
          className="whitespace-nowrap pr-4 text-xs font-semibold md:pr-5 md:text-sm"
        >
          Get in touch
        </motion.span>
      </motion.button>

      <motion.a
        href={whatsappHref}
        tabIndex={0}
        data-track-label="WhatsApp floating contact"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setWhatsappActive(true)}
        onMouseLeave={() => setWhatsappActive(false)}
        onFocus={() => setWhatsappActive(true)}
        onBlur={() => setWhatsappActive(false)}
        aria-label={`Chat on WhatsApp: ${message}`}
        title="Chat on WhatsApp"
        initial={{ width: 56 }}
        animate={{
          width: whatsappExpanded ? "var(--whatsapp-expanded-width)" : "var(--contact-size)",
          boxShadow: whatsappExpanded
            ? "0 12px 32px rgba(18,140,126,0.5)"
            : "0 8px 24px rgba(18,140,126,0.35)",
        }}
        transition={pillTransition}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        className="flex h-11 items-center overflow-hidden rounded-full border border-[#5be4a3]/60 bg-gradient-to-br from-[#16a875] via-[#087f5b] to-[#075e54] text-white shadow-inner [--contact-size:44px] [--whatsapp-expanded-width:194px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-200 md:h-14 md:[--contact-size:56px] md:[--whatsapp-expanded-width:224px]"
      >
        <motion.span
          aria-hidden="true"
          animate={{ scale: whatsappExpanded ? 1.08 : 1, rotate: whatsappExpanded ? -5 : 0 }}
          transition={reduceMotion ? { duration: 0 } : HOVER_TRANSITION}
          className="flex h-11 w-11 shrink-0 items-center justify-center md:h-14 md:w-14"
        >
          <FaWhatsapp className="h-6 w-6 md:h-8 md:w-8" />
        </motion.span>
        <motion.span
          aria-hidden={!whatsappExpanded}
          initial={false}
          animate={{ opacity: whatsappExpanded ? 1 : 0, x: whatsappExpanded ? 0 : 12 }}
          transition={reduceMotion ? { duration: 0 } : { ...HOVER_TRANSITION, delay: whatsappExpanded ? 0.04 : 0 }}
          className="whitespace-nowrap pr-4 text-xs font-semibold md:pr-5 md:text-sm"
        >
          Chat on WhatsApp
        </motion.span>
      </motion.a>
    </div>
  );
}
