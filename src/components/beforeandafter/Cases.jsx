"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  FaTooth,
  FaSeedling,
  FaSmileBeam,
  FaTeethOpen,
  FaProcedures,
  FaChild,
  FaEye,
  FaChevronRight,
  FaChevronLeft,
  FaTimes,
} from "react-icons/fa";

const cases = [
  // implants (تركيبات)
  ...Array.from({ length: 20 }, (_, i) => ({
    img: `/images/beforeandafter/implants/${i + 1}.webp`,
    type: "التركيبات الثابتة والمتحركة",
  })),

  // cosmatic filling (الحشوات التجميلية)
  ...Array.from({ length: 12 }, (_, i) => ({
    img: `/images/beforeandafter/cosmatic_filling/${50 + i}.webp`,
    type: "الحشوات التجميلية",
  })),

  // orthodontics (التقويم)
  ...Array.from({ length: 9 }, (_, i) => ({
    img: `/images/beforeandafter/orthodontics/${100 + i}.webp`,
    type: "التقويم",
  })),

  // surgery (جراحة الفم والزراعة)
  ...[
    "a","b","c","d","e","g","h","l","m","n","o","q","r","v","w","x","y","z",
    "a (2)","b (2)"
  ].map((name) => ({
    img: `/images/beforeandafter/surgery/${name}.webp`,
    type: "جراحة الفم والزراعة",
  })),

  // nerve (حشو العصب)
  ...[30,31,32,33,34,35,36,37,38,39,40,"000",42,44,45,46,47,48,49,499,123
  ].map((n) => ({
    img: `/images/beforeandafter/nerve/${n}.webp`,
    type: "علاج العصب",
  })),

  // children (طب أسنان الأطفال)
  ...[60,61,63,64,67,68,69,70,71].map((n) => ({
    img: `/images/beforeandafter/children/${n}.webp`,
    type: "طب أسنان الأطفال",
  })),
].flat();

export default function BeforeAfter() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedType, setSelectedType] = useState("الكل");
  const [currentPage, setCurrentPage] = useState(1);

  const casesPerPage = 9;

  const filteredCases =
    selectedType === "الكل"
      ? cases
      : cases.filter((c) => c.type === selectedType);

  const totalPages = Math.ceil(filteredCases.length / casesPerPage);
  const currentCases = filteredCases.slice(
    (currentPage - 1) * casesPerPage,
    currentPage * casesPerPage
  );

  const types = [
    { name: "الكل", icon: FaSmileBeam },
    { name: "التقويم", icon: FaTooth },
    { name: "جراحة الفم والزراعة", icon: FaSeedling },
    { name: "الحشوات التجميلية", icon: FaSmileBeam },
    { name: "التركيبات الثابتة والمتحركة", icon: FaTeethOpen },
    { name: "علاج العصب", icon: FaProcedures },
    { name: "طب أسنان الأطفال", icon: FaChild },
  ];

  const getVisiblePages = () => {
    const maxVisiblePages = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const end = Math.min(totalPages, start + maxVisiblePages - 1);
    
    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(1, end - maxVisiblePages + 1);
    }
    
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <section className="py-16 px-4 md:px-10 bg-gray-50" dir="rtl">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-center text-[#ED1C24] ">
        حالات قبل وبعد
      <div className="w-[16rem] h-1 mt-4 bg-[#ED1C24] mx-auto rounded-full"></div>
      </h1>

      {/* Filters */}
      <div className="flex justify-center gap-4 md:gap-6 mb-10 flex-wrap">
        {types.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => {
              setSelectedType(name);
              setCurrentPage(1);
            }}
            className={`flex cursor-pointer flex-col items-center p-4 rounded-xl shadow-md border-2 w-24 md:w-28 transition-all
              ${
                selectedType === name
                  ? "bg-[#ED1C24] text-white border-[#ED1C24] scale-105"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100 hover:border-[#ED1C24]/30"
              }`}
          >
            <Icon className="text-2xl mb-2" />
            <span className="text-xs md:text-sm text-center font-medium leading-tight">
              {name}
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
        {currentCases.map((c, i) => (
          <div
            key={i}
            onClick={() => setSelectedImage(c.img)}
            className="group relative bg-white shadow-lg rounded-xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={c.img}
                alt={`حالة ${c.type}`}
                fill
                className="object-cover cursor-pointer group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                unoptimized
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-4">
                <div className="text-white text-center">
                  <div className="font-bold text-sm md:text-base mb-1">
                    {c.type}
                  </div>
                  {/* <div className="text-xs opacity-90">
                    الحالة {(currentPage - 1) * casesPerPage + i + 1} من {filteredCases.length}
                  </div> */}
                </div>

                {/* Eye icon */}
                <div className="mt-3 bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <FaEye className="text-white text-lg" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col items-center gap-4 mt-10 cursor-pointer">
          {/* Page numbers */}
          <div className="cursor-pointer flex items-center gap-1 md:gap-2">
            {/* First page button */}
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="px-3 py-2 rounded-md cursor-pointer border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              الأولى
            </button>

            {/* Previous button */}
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 rounded-md cursor-pointer border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <FaChevronRight />
              <span className="hidden sm:inline cursor-pointer">السابق</span>
            </button>

            {/* Page numbers */}
            <div className="flex items-center gap-1 cursor-pointer">
              {visiblePages.map((page) => (
                <button key={page} onClick={() => setSelectedImage(null)}>
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`cursor-pointer w-8 h-8 md:w-10 md:h-10 rounded-md border flex items-center justify-center transition-all
                    ${
                      currentPage === page
                        ? "bg-[#ED1C24] text-white border-[#ED1C24] scale-110"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-[#ED1C24]/30"
                    }`}
                  >
                    {page}
                  </button>
                </button>
              ))}
            </div>

            {/* Next button */}
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-2 rounded-md cursor-pointer border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <span className="hidden sm:inline cursor-pointer"> التالي</span>
              <FaChevronLeft />
            </button>

            {/* Last page button */}
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="px-3 py-2 rounded-md border border-gray-300 cursor-pointer bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              الأخيرة
            </button>
          </div>

          {/* Page info */}
        </div>
      )}

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 md:-top-12 right-0 md:right-4 w-8 h-8 md:w-10 md:h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors z-10"
              >
                <FaTimes className="text-white text-lg" />
              </button>

              <Image
                src={selectedImage}
                alt="قبل وبعد"
                width={900}
                height={900}
                className="max-h-[80vh] md:max-h-[85vh] w-auto rounded-lg mx-auto"
                unoptimized
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}