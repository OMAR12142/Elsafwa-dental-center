"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const beforeAfterData = [
  {
    id: 1,
    image: "/images/beforeandafter/cosmatic_filling/52.webp",
    title: "علاج تسوس الأسنان",
    category: "تجميل",
  },
  {
    id: 2,
    image: "/images/beforeandafter/implants/2.webp",
    title: "تبييض الأسنان",
    category: "تبييض",
  },
  {
    id: 3,
    image: "/images/beforeandafter/implants/3.webp",
    title: "تركيبات الأسنان",
    category: "تركيبات",
  },
  {
    id: 4,
    image: "/images/beforeandafter/implants/4.webp",
    title: "تقويم الأسنان",
    category: "تقويم",
  },
  {
    id: 5,
    image: "/images/beforeandafter/implants/5.webp",
    title: "زراعة الأسنان",
    category: "زراعة",
  },
  {
    id: 6,
    image: "/images/beforeandafter/implants/7.webp",
    title: "حشوات تجميلية",
    category: "حشوات",
  },
];

export default function BeforeAfterSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [selectedImage, setSelectedImage] = useState(null);

  // التحكم في عدد الكروت حسب حجم الشاشة
  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 640) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else setVisibleCards(3);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const nextSlide = () => {
    if (currentIndex < beforeAfterData.length - visibleCards) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <section
      className="py-20 bg-gray-50 overflow-hidden font-[Cairo]"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-[#ED1C24] mb-3">
            نتائجنا تتحدث
          </h2>
          <div className="w-20 h-1 bg-[#ED1C24] mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">
            الفرق واضح - أحدث حالاتنا في المركز
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative group px-10">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg text-[#ED1C24] disabled:opacity-30 transition-all hover:bg-[#ED1C24] hover:text-white"
          >
            <ChevronLeft size={30} />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentIndex >= beforeAfterData.length - visibleCards}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg text-[#ED1C24] disabled:opacity-30 transition-all hover:bg-[#ED1C24] hover:text-white"
          >
            <ChevronRight size={30} />
          </button>

          {/* Cards Grid with Smooth Transition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500 ease-in-out">
            {beforeAfterData
              .slice(currentIndex, currentIndex + visibleCards)
              .map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-[2rem] overflow-hidden shadow-md border border-gray-100 group/card hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain transition-transform duration-700 group-hover/card:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {/* Hover Overlay */}
                    <div
                      onClick={() => setSelectedImage(item.image)}
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                    >
                      <div className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white">
                        <Maximize2 size={24} />
                      </div>
                    </div>
                  </div>
                  <div className="p-6 text-right">
                    <span className="text-xs font-bold text-[#ED1C24] bg-red-50 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-gray-800">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({
            length: Math.ceil(beforeAfterData.length / visibleCards),
          }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx * visibleCards)}
              className={`h-2 rounded-full transition-all duration-300 ${
                Math.floor(currentIndex / visibleCards) === idx
                  ? "w-8 bg-[#ED1C24]"
                  : "w-2 bg-gray-300 hover:bg-[#ED1C24]/50"
              }`}
            />
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white border-2 border-[#ED1C24] text-[#ED1C24] font-bold rounded-full hover:bg-[#ED1C24] hover:text-white transition-all duration-300 group"
          >
            عرض المزيد من الحالات
            <ArrowLeft
              className="group-hover:-translate-x-2 transition-transform"
              size={20}
            />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-10 right-10 text-white hover:text-[#ED1C24] transition-colors">
            <X size={40} />
          </button>
          <div className="relative w-full max-w-5xl aspect-square sm:aspect-video">
            <Image
              src={selectedImage}
              alt="Full view"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </section>
  );
}
