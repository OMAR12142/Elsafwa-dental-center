"use client";

import React, { useState, useEffect } from "react";
import {
  FaVideo,
  FaPlay,
  FaEye,
  FaShareAlt,
  FaExternalLinkAlt,
  FaYoutube,
  FaClock,
} from "react-icons/fa";
import { FiChevronRight, FiChevronLeft } from "react-icons/fi";

const videos = [
  "QJURr4tm5Nk",
  "gL-uGQbgwa0",
  "weLXzrx-HZs",
  "5LasuNyOT5o",
  "Fan7H30rAUo",
  "93z5UfK1qF8",
];

export default function Doctorintv() {
  const [currentPage, setCurrentPage] = useState(0);
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const videosPerPage = 6;

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const totalPages = Math.ceil(videos.length / videosPerPage);
  const startIndex = currentPage * videosPerPage;
  const currentVideos = videos.slice(startIndex, startIndex + videosPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const shareVideo = (videoId, title) => {
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    if (navigator.share) {
      navigator.share({
        title: title,
        text: `شاهد ${title} على قناة مركز الصفوة`,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      alert("تم نسخ رابط الفيديو!");
    }
  };

  const openYouTube = (videoId) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
  };

  return (
    <section
      className="relative bg-gradient-to-b from-white via-[#fefefe] to-gray-50/50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 overflow-hidden"
      dir="rtl"
    >
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-[#ED1C24]/5 to-transparent rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-[#1A237E]/5 to-transparent rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#ED1C24] to-[#FF5252] rounded-full blur-lg opacity-50"></div>
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-[#ED1C24] to-[#FF5252] rounded-full flex items-center justify-center shadow-lg">
                <FaVideo className="text-white text-xl sm:text-2xl" />
              </div>
            </div>

            <div className="text-center sm:text-right">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                <span className="text-[#ED1C24]">حلقات</span> من قناة مركز
                الصفوة لطب الأسنان  
              </h2>
              <p className="text-gray-600 text-lg sm:text-base md:text-lg">
                 على YouTube
              </p>
            </div>
          </div>
        </div>

        {/* Videos Grid */}
        <div className="relative">
          {/* Navigation Buttons for Desktop */}
          {!isMobile && totalPages > 1 && (
            <>
              <button
                onClick={prevPage}
                className="absolute -right-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
                aria-label="الصفحة السابقة"
              >
                <FiChevronRight className="text-gray-700 text-xl" />
              </button>
              <button
                onClick={nextPage}
                className="absolute -left-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
                aria-label="الصفحة التالية"
              >
                <FiChevronLeft className="text-gray-700 text-xl" />
              </button>
            </>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {currentVideos.map((videoId, index) => (
              <div
                key={videoId}
                className="group relative bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
                onMouseEnter={() => setHoveredVideo(index)}
                onMouseLeave={() => setHoveredVideo(null)}
              >
                {/* Video Container */}
                <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-black">
                  {/* Video */}
                  <div className="w-full h-full">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${videoId}?modestbranding=1&rel=0`}
                      title={`فيديو توعوي ${index + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>

                  {/* Overlay on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4`}
                  >
                    <div className="text-white text-right w-full">
                      <h3 className="font-bold text-sm sm:text-base mb-2 line-clamp-2">
                        حلقة توعوية {index + 1}
                      </h3>
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <div className="flex items-center gap-2">
                          <FaClock className="text-white/80" />
                        </div>
                        <div className="flex items-center gap-2">
                          <FaEye className="text-white/80" />\{" "}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#ED1C24] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                      <FaPlay className="text-white text-lg sm:text-xl ml-1" />
                    </div>
                  </div>
                </div>

                {/* Video Info */}
                <div className="p-3 sm:p-4 md:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg mb-1 sm:mb-2 line-clamp-2">
                        حلقة توعوية {index + 1}
                      </h3>
                      <div className="flex items-center gap-3 text-gray-600 text-xs sm:text-sm">
                        <span className="flex items-center gap-1">
                          <FaClock className="text-[#ED1C24]" />
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <FaEye className="text-[#ED1C24]" />
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 sm:gap-2">
                      <button
                        onClick={() =>
                          shareVideo(videoId, `حلقة توعوية ${index + 1}`)
                        }
                        className="p-2 text-gray-600 hover:text-[#ED1C24] hover:bg-red-50 rounded-lg transition-colors"
                        title="مشاركة"
                      >
                        <FaShareAlt className="text-sm sm:text-base" />
                      </button>
                      <button
                        onClick={() => openYouTube(videoId)}
                        className="p-2 text-gray-600 hover:text-[#FF0000] hover:bg-red-50 rounded-lg transition-colors"
                        title="فتح في YouTube"
                      >
                        <FaYoutube className="text-sm sm:text-base" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hover Gradient Border */}
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl border-2 border-transparent group-hover:border-[#ED1C24]/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8 md:mt-10">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    currentPage === index
                      ? "bg-[#ED1C24] scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`الصفحة ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Mobile Navigation Buttons */}
          {isMobile && totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prevPage}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <FiChevronRight className="text-gray-700" />
                <span className="text-sm">السابق</span>
              </button>
              <span className="text-gray-600 text-sm">
                {currentPage + 1} / {totalPages}
              </span>
              <button
                onClick={nextPage}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <span className="text-sm">التالي</span>
                <FiChevronLeft className="text-gray-700" />
              </button>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="mt-8 sm:mt-12 md:mt-16 text-center">
          <div className="bg-gradient-to-r from-[#ED1C24]/5 via-white to-[#1A237E]/5 rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-200">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              اشترك في قناتنا على YouTube
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-6 max-w-2xl mx-auto">
              لمشاهدة المزيد من الفيديوهات التوعوية والنصائح الطبية من الدكتور
              محمد حلمي الحسيني
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <a
                href="https://www.youtube.com/@AlsafwaDentalCenter"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF0000] text-white rounded-xl font-semibold hover:bg-[#CC0000] hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-lg"
              >
                <FaYoutube className="text-xl" />
                زيارة القناة على YouTube
              </a>
              <button
                onClick={() => shareVideo(videos[0], "حلقة توعوية")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-800 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow"
              >
                <FaShareAlt />
                مشاركة القناة
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
