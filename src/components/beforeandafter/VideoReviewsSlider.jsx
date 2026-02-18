"use client";
import { useState, useEffect } from "react";
import { Play, X, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const videoReviews = [
  {
    id: 1,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771251314/%D8%A3%D9%8A%D8%A9_%D8%B5%D9%84%D8%A7%D8%AD_uygmi1.mp4",
    thumbnail: "/images/thumbnail/aya_salah.png",
    treatment: "تركيبات",
  },
  {
    id: 2,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771251279/%D9%87%D8%B4%D8%A7%D9%85_%D8%BA%D9%86%D9%8A%D9%85_npeb8k.mp4",
    thumbnail: "/images/thumbnail/hesham_ghonim.png",
    treatment: "تركيبات",
  },
  {
    id: 3,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771328617/%D8%B1%D8%B6%D8%A7_nsikd8.mp4",
    thumbnail: "/images/thumbnail/reda_taqwem.png",
    treatment: "التقويم",
  },
  {
    id: 4,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771251276/%D8%A3%D9%8A%D8%A9_%D8%AE%D8%A7%D9%84%D8%AF_aah3q3.mp4",
    thumbnail: "/images/thumbnail/aya_khaled.png",
    treatment: "تركيبات",
  },
  {
    id: 5,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771329982/frontal_view_kgmtoo.mp4",
    thumbnail: "/images/thumbnail/elsayed_taqwem.png",
    treatment: "التقويم",
  },
  {
    id: 6,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771251271/%D9%86%D8%A8%D9%8A%D9%87%D8%A9_%D8%A7%D8%B3%D9%85%D8%A7%D8%B9%D9%8A%D9%84_mjgkiz.mp4",
    thumbnail: "/images/thumbnail/nabeh_ismail.png",
    treatment: "تركيبات",
  },
  {
    id: 7,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771420406/%D9%85%D9%84%D9%83_%D9%8A%D8%A7%D8%B3%D8%B1_vt5dhp.mp4",
    thumbnail: "/images/thumbnail/malak_taqweem.png",
    treatment: "التقويم",
  },
  {
    id: 8,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771251249/%D9%85%D8%AD%D9%85%D8%AF_%D8%B2%D9%8A%D9%86_%D8%A8%D9%8A%D8%B4%D8%AA%D8%A9_x6837m.mp4",
    thumbnail: "/images/thumbnail/mohamed_zain.png",
    treatment: "تركيبات",
  },
  {
    id: 9,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771421308/%D8%B9%D9%84%D9%8A_pzyct1.mp4",
    thumbnail: "/images/thumbnail/ali_taqwem.png",
    treatment: "التقويم",
  },
  {
    id: 10,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771251203/%D8%B1%D8%A8%D8%A7%D8%A8_%D9%85%D8%B4%D9%87%D9%88%D8%B1%D8%B1_pbrxed.mp4",
    thumbnail: "/images/thumbnail/rabab.png",
    treatment: "تركيبات",
  },
  {
    id: 11,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771251273/%D8%A5%D9%8A%D9%85%D8%A7%D9%86_%D8%B4%D9%84%D8%AA%D9%88%D8%AA_xtxa5n.mp4",
    thumbnail: "/images/thumbnail/eman.png",
    treatment: "تركيبات",
  },
  {
    id: 12,
    videoUrl:
      "https://res.cloudinary.com/dcrps0oeu/video/upload/v1771251233/%D9%86%D8%A7%D8%AC%D8%AD_brodea.mp4",
    thumbnail: "/images/thumbnail/nageh.png",
    treatment: "تركيبات",
  },
];

export default function VideoReviewsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 768) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else setVisibleCards(3);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const nextSlide = () => {
    if (currentIndex < videoReviews.length - visibleCards) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <section className="py-20 bg-white overflow-hidden font-[Cairo]" dir="rtl">
      <div className="max-w-[1400px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block p-4 bg-red-50 rounded-2xl mb-4 transform hover:rotate-12 transition-transform duration-300">
            <Quote className="text-[#ED1C24] rotate-180" size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            ابتسامة جديدة.. <span className="text-[#ED1C24]">حياة مختلفة</span>
          </h2>
          <div className="w-24 h-1.5 bg-[#ED1C24] mx-auto rounded-full mb-6"></div>
        </div>

        <div className="relative group px-2 sm:px-12">
          {/* Nav Buttons */}
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-white shadow-xl text-[#ED1C24] disabled:opacity-20 hover:bg-[#ED1C24] hover:text-white transition-all transform hover:scale-110"
          >
            <ChevronLeft size={32} />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentIndex >= videoReviews.length - visibleCards}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-white shadow-xl text-[#ED1C24] disabled:opacity-20 hover:bg-[#ED1C24] hover:text-white transition-all transform hover:scale-110"
          >
            <ChevronRight size={32} />
          </button>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videoReviews
              .slice(currentIndex, currentIndex + visibleCards)
              .map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-50 rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group/card border border-gray-100"
                >
                  <div
                    className="relative aspect-[4/5]  cursor-pointer"
                    onClick={() => setActiveVideo(item.videoUrl)}
                  >
                    <div className="absolute inset-0  flex items-center justify-center">
                      <img
                        src={item.thumbnail}
                        alt={item.treatment}
                        // تغيير object-cover إلى object-contain لظهور الثبنيل كاملاً
                        className="w-full h-full object-cover  group-hover/card:scale-105 transition-transform duration-700"
                      />
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-[#ED1C24]/90 rounded-full flex items-center justify-center text-white shadow-2xl group-hover/card:scale-110 transition-transform z-10">
                        <Play size={28} fill="currentColor" className="mr-1" />
                      </div>
                    </div>

                    <div className="absolute bottom-6 right-6 left-6 text-right z-10">
                      <span className="inline-block text-white/95 bg-[#ED1C24]/90 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-bold shadow-lg">
                        {item.treatment}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {Array.from({
            length: Math.max(0, videoReviews.length - visibleCards + 1),
          }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx ? "w-10 bg-[#ED1C24]" : "w-3 bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <button className="absolute top-6 right-6 text-white hover:text-[#ED1C24] z-[110] p-2 bg-black/20 rounded-full">
            <X size={40} />
          </button>
          
          {/* Modal Container */}
          <div
            className="relative w-full max-w-[500px] h-[85vh] rounded-3xl overflow-hidden shadow-2xl bg-black flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={activeVideo}
              // تغيير object-cover إلى object-contain لظهور الفيديو كاملاً (طول وعرض)
              className="w-full h-full object-contain"
              controls
              autoPlay
            />
          </div>
        </div>
      )}
    </section>
  );
}