"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle, Award, Star, BookOpen } from "lucide-react";

export default function Aboutdoctor() {
  const certifications = [
    "شهادة الجودة الطبية بالأكاديمية الكندية للدراسات المتقدمة",
    "عضو الأكاديمية الأمريكية لطب الأسنان التجميلي",
    "البورد الأمريكي لتطبيقات الليزر في طب الأسنان",
    "دراسات عليا تركيبات الأسنان",
    "زميل الجمعية العالمية لتقويم الأسنان"
  ];


  return (
    <section
      className="relative bg-gradient-to-b from-[#fefefe] via-white to-gray-50/50 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden"
      dir="rtl"
    >
      {/* Background decorative elements */}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}

        {/* Main Content Grid - Reversed Order */}
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 md:gap-12 lg:gap-14 xl:gap-16">
          {/* الصورة على اليمين - Image on the Right */}
          <div className="w-full lg:w-2/5 relative order-2 lg:order-2">

            <div className="relative group">
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl">
                <Image
                  src="/images/about/about_doctor.png"
                  alt="الدكتور محمد حلمي الحسيني"
                  width={600}
                  height={750}
                  className="w-full h-auto object-cover transform transition-all duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Floating Badge - Reversed side */}
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 transform transition-all duration-500 group-hover:scale-105">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#ed1c24]/10 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#ed1c24]" />
                  </div>
                  <div>
                    <div className="text-lg sm:text-xl font-bold text-[#ed1c24]">
                      20+
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600">
                      سنة خبرة
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* المحتوى النصي على اليسار - Content on the Left */}
          <div className="w-full lg:w-3/5 order-0 lg:order-0">
            {/* Stats Section */}

            {/* Certifications Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-l from-[#ed1c24] to-[#ff4444] p-4 sm:p-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white">
                    الدكتور / محمد حلمي الحسيني{" "}
                  </h3>
                </div>
              </div>

              <div className="p-4 sm:p-6 md:p-8">
                <div className="space-y-3 sm:space-y-4 md:space-y-5">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="flex items-start  sm:gap-4 p-3 sm:p-4 rounded-xl hover:bg-gray-50/50 transition-all duration-300 group cursor-default"
                    >
                      <div className="flex-shrink-0   ">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#ed1c24]/10 rounded-full flex items-center justify-center group-hover:bg-[#ed1c24]/20 transition-colors">
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-[#ed1c24]" />
                        </div>
                      </div>
                      <p className="text-sm sm:text-base md:text-lg text-gray-800 font-medium leading-relaxed flex-1 text-right">
                        {cert}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}