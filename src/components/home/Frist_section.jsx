"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import {
  FaWhatsapp,
  FaClock,
  FaCalendarAlt,
  FaPhoneAlt,
  FaChevronLeft,
  FaChevronRight,
  FaMapMarkerAlt,
  FaCalendarCheck,
  FaFacebook,
} from "react-icons/fa";

export default function Frist_section() {
  // الحفاظ على مصفوفة الصور الأصلية مع إضافة alt للمحرك فقط
  const images = [
    
    {
      src: "/images/hero/doctor.webp",
      alt: "مركز الصفوة لطب وجراحة الفم والأسنان",
    },
    { src: "/images/hero/doctor2.webp", alt: "دكتور محمد حلمي الحسيني" },
    { src: "/images/hero/doctor6.webp", alt: "عيادة الصفوة" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, images.length]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((current) => (current + 1) % images.length);
  }, [images.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  }, [images.length]);

  const handleWhatsappClick = () => {
    const phoneNumber = "201002414953";
    const message = "مرحبًا، أودّ الاستفسار عن إحدى خدمات العيادة.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="relative w-full mt-10 md:mt-0">
      {/* Hero Section */}
      <div
        className="relative h-[60vh] md:h-[85vh] w-full overflow-hidden"
        onMouseEnter={() => !isMobile && setIsPaused(true)}
        onMouseLeave={() => !isMobile && setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setTimeout(() => setIsPaused(false), 3000)}
      >
        {/* Image Slides - استبدال backgroundImage بـ Image SEO */}
        {images.map((img, idx) => (
          <div
            key={idx}
            aria-hidden={currentIndex !== idx}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              currentIndex === idx
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={idx === 0}
              className="object-cover"
            />
            {/* الحفاظ على الـ Overlay والستايل الأصلي */}
            <div
              className="absolute inset-0 z-10"
              style={{
                backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.25), rgba(0,0,0,0.15))`,
              }}
            />
          </div>
        ))}

        {/* Navigation Arrows */}
        {!isMobile && (
          <>
            <button
              onClick={goToPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all"
              aria-label="Previous slide"
            >
              <FaChevronLeft className="text-white text-xl" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all"
              aria-label="Next slide"
            >
              <FaChevronRight className="text-white text-xl" />
            </button>
          </>
        )}

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentIndex === idx
                  ? "bg-[#ed1c24] scale-110"
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Hero Content - النصوص الأصلية بدون تغيير */}
        <div className="relative z-20 h-full flex items-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-3 md:mb-4 leading-tight">
                مركز الصفوة – خبرة 20 عامًا في طب وجراحة الفم والأسنان 
              </h1>

              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white/90 font-semibold mb-4 md:mb-6">
                دكتور / محمد حلمي الحسيني
              </h2>

              <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-6 md:mb-8 px-2">
                نلتزم بتقديم رعاية متقدمة بأحدث التقنيات وبإهتمام شخصي لكل مريض.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
                <button
                  onClick={handleWhatsappClick}
                  className="inline-flex items-center justify-center gap-2 md:gap-3 px-5 md:px-6 py-3 bg-[#ed1c24] text-white rounded-full font-semibold shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-200 text-sm md:text-base"
                >
                  <FaWhatsapp className="text-lg md:text-xl" />
                  احجز الآن
                </button>

                <a
                  href="https://www.facebook.com/alsafwa.dentalcenter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 md:px-6 py-3 bg-white text-gray-900 rounded-full font-medium shadow hover:scale-[1.02] active:scale-95 transition-all duration-200 text-sm md:text-base"
                >
                  <FaFacebook className="text-lg md:text-xl" />
                  تواصل معنا
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
      </div>

      {/* Improved Schedule Card */}
      <div className="relative z-30 -mt-12 sm:-mt-16 md:-mt-20 lg:-mt-24 flex justify-center px-4">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 w-full max-w-6xl mx-2 border border-gray-100">
          <div className="text-center mb-6 md:mb-8">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#ed1c24] mb-2">
              مواعيد العمل
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            {/* كروت المواعيد كما هي تماماً */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-5 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
              <div className="flex flex-col items-center text-center h-full">
                <div className="mb-4 p-3 bg-[#ed1c24]/10 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <FaCalendarAlt className="text-[#ed1c24] text-2xl sm:text-3xl" />
                </div>
                <h4 className="font-bold text-gray-800 text-lg sm:text-xl mb-2">
                  أيام العمل
                </h4>
                <p className="text-gray-600 mb-3 flex-grow font-medium">
                  من السبت إلى الأربعاء
                </p>
                <div className="mt-auto">
                  <div className="inline-flex items-center gap-2 bg-[#ed1c24]/5 px-4 py-2 rounded-full">
                    <span className="text-[#ed1c24] font-bold text-lg">
                      ٢ مساءً – ٩ مساءً
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-5 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
              <div className="flex flex-col items-center text-center h-full">
                <div className="mb-4 p-3 bg-blue-50 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <FaCalendarCheck className="text-emerald-600 text-2xl sm:text-3xl" />
                </div>
                <h4 className="font-bold text-gray-800 text-lg sm:text-xl mb-2">
                  مواعييد الحجز
                </h4>
                <p className="text-gray-600 mb-3 flex-grow"></p>
                <div className="mt-auto">
                  <div className="inline-flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-full">
                    <span className="text-emerald-600 font-bold text-lg">
                      ١٢ – ٢ ظهراً
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-5 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
              <div className="flex flex-col items-center text-center h-full">
                <div className="mb-4 p-3 bg-amber-50 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <FaClock className="text-[#ed1c24] text-2xl sm:text-3xl" />
                </div>
                <h4 className="font-bold text-gray-800 text-lg sm:text-xl mb-2">
                  نهاية الأسبوع
                </h4>
                <p className="text-gray-600 mb-3 flex-grow font-medium">
                  الخميس والجمعة
                </p>
                <div className="mt-auto">
                  <div className="inline-flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full">
                    <span className="text-[#ed1c24] font-bold text-lg">
                      إجازة
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-5 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
              <div className="flex flex-col items-center text-center h-full">
                <div className="mb-4 p-3 bg-emerald-50 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <FaMapMarkerAlt className="text-emerald-600 text-2xl sm:text-3xl" />
                </div>
                <h4 className="font-bold text-gray-800 text-lg sm:text-xl mb-2">
                  الموقع
                </h4>
                <p className="text-gray-600 mb-3 flex-grow text-sm font-medium">
                  الغربيه - طنطا
                </p>
                <div className="mt-auto text-center">
                  <div className="inline-flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-full">
                    <span className="text-emerald-700 font-bold text-[10px] leading-4">
                      12 شارع درب الإبشيهي متفرع من شارع المديرية - الدور الرابع
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
