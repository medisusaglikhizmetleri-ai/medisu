"use client";

import { useEffect } from "react";
import { Phone, MessageCircle } from "lucide-react";

export default function ContactBar() {
  useEffect(() => {
    function track(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;
      const phone = link.protocol === "tel:";
      if (!phone && !["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(link.hostname)) return;
      const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
      analytics.gtag?.("event", phone ? "phone_click" : "whatsapp_click", {
        placement: link.closest(".contact-bar") ? "mobile_bar" : "page",
        page_location: location.origin + "/",
        page_title: "MEDISU",
        page_referrer: "",
      });
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, []);

  return (
    <nav aria-label="İletişim" className="contact-bar">
      <a href="tel:+905428939646"><Phone size={19} aria-hidden />Hemen Ara</a>
      <a href="https://wa.me/905428939646" target="_blank" rel="noopener noreferrer">
        <MessageCircle size={20} aria-hidden />WhatsApp
      </a>
    </nav>
  );
}

