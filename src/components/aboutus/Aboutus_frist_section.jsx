"use client"; // ضروري جداً عشان useEffect و useState

import { useEffect, useState } from "react";
// لاحظ استخدامنا لمسارات نسبية عادية كما طلبت
import { Star, Award, Users, Clock } from "lucide-react";

export default function AboutusFirst() {
  const [count, setCount] = useState(0);
  const target = 20;

  useEffect(() => {
    let timer;
    if (count < target) {
      timer = setTimeout(() => setCount(count + 1), 60); // سرعت العداد شوية
    }
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <section className="pt-12 pb-12 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[#ED1C24] text-4xl md:text-5xl font-extrabold mb-4">
            من نحن
          </h2>
          <div className="w-20 h-1 bg-[#ED1C24] mx-auto rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 space-y-8 text-right">
            <div className="space-y-6">
              <h3 className="text-[#ED1C24] text-3xl md:text-4xl font-bold">
                مركز الصفوة
              </h3>

              <p className="text-gray-800 text-lg md:text-xl leading-relaxed font-medium">
                في مركز الصفوة نقدم أفضل الخدمات الطبية منذ أكثر من عقدين من
                الزمن، مع التزام تام بالجودة والاحترافية في رعاية المرضى. هدفنا
                ليس فقط العلاج، بل بناء علاقة ثقة تدوم مع كل ابتسامة.
              </p>
            </div>

            {/* Icons Grid - إضافة بسيطة لتحسين الشكل */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-gray-700">
                <Award className="text-[#ED1C24]" size={20} />
                <span>
                  من أول اتصال حتى نهاية خطة علاجك، نهتم بك بأدق التفاصيل.
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Users className="text-[#ED1C24]" size={20} />
                <span>
                  بنستخدم أحدث الأجهزة والتقنيات لضمان نتائج دقيقة وآمنة.
                </span>
              </div>
            </div>
          </div>

          {/* Animated Counter Card */}
          <div className="relative w-full lg:w-auto">
            <div className="bg-white rounded-3xl p-10 shadow-2xl border border-gray-100 text-center transform hover:scale-105 transition-all duration-500 min-w-[280px]">
              {/* Counter Number */}
              <div className="relative mb-4">
                <span className="text-7xl md:text-8xl font-extrabold text-[#ED1C24] tabular-nums">
                  {count}+
                </span>
              </div>

              <p className="text-xl md:text-2xl text-gray-800 font-bold">
                سنة من الخبرة
              </p>

              {/* Progress Bar */}
              <div className="w-full h-3 bg-gray-100 rounded-full mt-6 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-l from-[#ED1C24] to-[#ff4d54] rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${(count / target) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-12 h-12 border-t-4 border-r-4 border-[#ED1C24] rounded-tr-2xl opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-4 border-l-4 border-[#ED1C24] rounded-bl-2xl opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
