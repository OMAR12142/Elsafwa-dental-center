"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faYoutube,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { 
  faLocationDot, 
  faPhone, 
  faEnvelope, 
  faClock, 
  faChevronLeft 
} from "@fortawesome/free-solid-svg-icons";
import logo from "@/public/images/hero/logo.webp";

export default function Footer() {
  const message = `👋 مرحباً، أود الاستفسار عن خدمات عيادة الصفوة.`;
  const whatsappUrl = `https://wa.me/201002414953?text=${encodeURIComponent(message)}`;

  return (
    <footer
      className="bg-[#f8fafc] text-gray-700 pt-8 pb-8 px-6 md:px-12 border-t border-gray-100 font-[Cairo]"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* القسم الأول: عن العيادة */}
        <div className="space-y-6 text-center md:text-right">
          <Image
            src={logo}
            alt="عيادة الصفوة - Logo"
            width={180}
            height={70}
            className="mx-auto md:mx-0 drop-shadow-sm brightness-110"
          />
          <p className="text-gray-500 leading-relaxed text-sm md:text-base">
            عيادة الصفوة لطب الأسنان، نسعى دائماً لتقديم أفضل الخدمات الطبية
            بأحدث التقنيات لضمان ابتسامة مشرقة وصحية لعملائنا.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            {[
              {
                icon: faFacebookF,
                url: "https://facebook.com/...",
                color: "hover:bg-blue-600",
              },
              {
                icon: faYoutube,
                url: "https://youtube.com/...",
                color: "hover:bg-red-600",
              },
              {
                icon: faWhatsapp,
                url: whatsappUrl,
                color: "hover:bg-green-500",
              },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 text-gray-400 transition-all duration-300 ${social.color} hover:text-white hover:-translate-y-1`}
              >
                <FontAwesomeIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* القسم الثاني: روابط سريعة */}
        <div className="text-center md:text-right">
          <h3 className="font-bold text-xl mb-6 relative inline-block">
            الصفحات
          </h3>
          <ul className="space-y-3">
            {[
              "الرئيسية",
              "الخدمات",
              "حالات قبل وبعد",
              "من نحن",
              "تواصل معنا",
            ].map((link) => (
              <li key={link}>
                <Link
                  href="#"
                  className="group flex items-center justify-center md:justify-start gap-2 text-gray-500 hover:text-[#ed1c24] transition-colors"
                >
                  <FontAwesomeIcon
                    icon={faChevronLeft}
                    className="text-[10px] opacity-0 group-hover:opacity-100 transition-all"
                  />
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* القسم الثالث: الخدمات */}
        <div className="text-center md:text-right">
          <h3 className="font-bold text-xl mb-6 relative inline-block">
            خدماتنا
          </h3>
          <ul className="grid grid-cols-1 gap-3 text-gray-500">
            {[
              "زراعة الأسنان",
              "تقويم الأسنان",
              "طب أسنان الأطفال",
              "تبييض بالليزر",
              "حشو العصب",
            ].map((service) => (
              <li
                key={service}
                className="hover:text-[#ed1c24] cursor-default transition-colors"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* القسم الرابع: التواصل والمواعيد */}
        <div className="text-center md:text-right space-y-6">
          <h3 className="font-bold text-xl mb-6 relative inline-block">
            معلومات التواصل
          </h3>
          <div className="space-y-4">
            <div className="flex items-start justify-center md:justify-start gap-3">
              <FontAwesomeIcon
                icon={faLocationDot}
                className="text-[#ed1c24] mt-1"
              />
              <p className="text-sm">
                طنطا - 12 شارع درب الإبشيهي متفرع من شارع المديرية - الدور
                الرابع
              </p>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <FontAwesomeIcon icon={faPhone} className="text-[#ed1c24]" />
              <a
                href="tel:+201002414953"
                className="hover:text-[#ed1c24] dir-ltr text-sm font-bold"
              >
                01002414953
              </a>
            </div>
            <div className="bg-red-50 p-4 rounded-2xl border-r-4 border-[#ed1c24]">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2 text-[#ed1c24] font-bold">
                <FontAwesomeIcon icon={faClock} />
                <span>مواعيد العمل</span>
              </div>
              <p className="text-xs leading-relaxed text-gray-600">
                السبت - الأربعاء: 02:00 م - 09:00 م
                <br />
                <span className="font-bold text-red-600">
                  الخميس والجمعة عطلة
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* الحقوق */}
<div className="max-w-7xl mx-auto mt-6 pt-8 border-t border-gray-200">
  <div className="flex justify-center items-center text-sm text-gray-400">
    <p className="text-center">
      © {new Date().getFullYear()} عيادة الصفوة لطب الأسنان. جميع الحقوق محفوظة.
    </p>
  </div>
</div>
    </footer>
  );
}