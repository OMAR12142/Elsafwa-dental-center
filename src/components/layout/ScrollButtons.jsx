"use client";

import { useState, useEffect } from "react";
import { FaArrowUp, FaWhatsapp } from "react-icons/fa";

export default function ScrollButtons() {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToWhatsApp = () => {
    const whatsappUrl = `https://wa.me/201002414953?text=${encodeURIComponent(
      "مرحبا، أود الاستفسار عن خدمات العيادة",
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  useEffect(() => {
    const handleScroll = () => {
      // إظهار زر الصعود بعد تخطي 300 بيكسل
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-[999]">
      {/* زر الصعود للأعلى - مع أنيميشن دخول وخروج */}
      <button
        onClick={scrollToTop}
        className={`bg-[#ed1c24] cursor-pointer text-white p-3.5 rounded-full shadow-2xl transition-all duration-500 transform hover:scale-110 active:scale-95 flex items-center justify-center ${
          isVisible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-10 opacity-0 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <FaArrowUp size={20} className="animate-bounce-slow" />
      </button>

      {/* زر الواتساب - ثابت بلمسة تفاعلية */}
      <button
        onClick={goToWhatsApp}
        className="bg-[#25D366] cursor-pointer text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center group relative"
        aria-label="Contact on WhatsApp"
      >
        {/* تأثير النبض الخارجي لجذب الانتباه */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:hidden"></span>

        <FaWhatsapp size={24} className="relative z-10" />
      </button>

      <style jsx global>{`
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
      `}</style>
    </div>
  );
}
