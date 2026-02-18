"use client";

import React from "react";
import Image from "next/image";
import BookingForm from "./BookingForm";
import { FaAward, FaTooth, FaTools, FaUserFriends } from "react-icons/fa";
import { motion } from "framer-motion";

export default function SecondSection() {
  const features = [
    {
      icon: <FaAward className="text-2xl text-white" aria-hidden="true" />,
      title: "خبرة 20 سنة",
      desc: "نتميز بخبرة طويلة تضمن أعلى جودة في الرعاية الطبية والنتائج المميزة.",
      bgColor: "bg-gradient-to-br from-red-500 to-red-700",
      delay: 0.1,
    },
    {
      icon: (
        <FaUserFriends className="text-2xl text-white" aria-hidden="true" />
      ),
      title: "رعاية شخصية",
      desc: "من أول اتصال حتى نهاية خطة علاجك، نهتم بك بأدق التفاصيل.",
      bgColor: "bg-gradient-to-br from-blue-500 to-blue-700",
      delay: 0.2,
    },
    {
      icon: <FaTools className="text-2xl text-white" aria-hidden="true" />,
      title: "أحدث التقنيات",
      desc: "بنستخدم أحدث الأجهزة والتقنيات لضمان نتائج دقيقة وآمنة.",
      bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-700",
      delay: 0.3,
    },
    {
      icon: <FaTooth className="text-2xl text-white" aria-hidden="true" />,
      title: "تنوع الخدمات",
      desc: "زراعة الأسنان، التقويم، التبييض، الفينير، وعلاجات تجميلية متكاملة.",
      bgColor: "bg-gradient-to-br from-purple-500 to-purple-700",
      delay: 0.4,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <section
      className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 py-16 md:py-20 overflow-hidden"
      aria-labelledby="features-title"
    >
      {/* عناصر زخرفية خلفية */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-red-100 rounded-full opacity-10 blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-100 rounded-full opacity-10 blur-xl"></div>
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-emerald-100 rounded-full opacity-10 blur-xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* العنوان الرئيسي */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-block relative">
            <span className="absolute -top-4 -right-4 w-8 h-8 bg-red-100 rounded-full"></span>
            {/* استخدام H2 بدلاً من Div لتحسين التسلسل الهرمي */}
            <h2
              id="features-title"
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 relative"
            >
              <span className="relative">
                <span className="text-red-600">مركز الصفوة</span>
                <span className="text-gray-800"> - 20 عاماً من الخبرة</span>
              </span>
            </h2>
          </div>

          <p className="mt-4 text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            رؤيتنا تتجسد في رعاية ابتسامتك بأحدث التقنيات وأفضل الخبرات
          </p>
        </motion.div>

        {/* المحتوى الرئيسي */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* الجانب الأيمن: المميزات والشعار */}
          <div className="lg:col-span-5">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* الشعار */}
              <motion.article
                variants={itemVariants}
                className="relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
                    <Image
                      src="/images/hero/logo.webp"
                      alt="شعار مركز الصفوة لطب الأسنان"
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 128px, 160px"
                    />
                  </div>
                  <div className="text-center md:text-right">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                      لماذا تختار الصفوة؟
                    </h3>
                    <p className="text-gray-600 text-sm md:text-base">
                      لأن صحتك وثقتك هي أولويتنا، نقدم لك تجربة علاجية استثنائية
                      تجمع بين الخبرة والاحترافية والرعاية الشخصية
                    </p>
                  </div>
                </div>
                <div
                  className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-600 rotate-45"
                  aria-hidden="true"
                ></div>
              </motion.article>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {features.map((feature, index) => (
                  <motion.article
                    key={index}
                    variants={itemVariants}
                    custom={feature.delay}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    className="group cursor-pointer"
                  >
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ED1C24] to-red-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            {feature.icon}
                          </div>
                        </div>
                        {/* المحتوى */}
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-red-600 transition-colors">
                            {feature.title}
                          </h4>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {feature.desc}
                          </p>
                        </div>
                      </div>

                      <div
                        className="mt-3 pt-3 border-t border-gray-100"
                        aria-hidden="true"
                      >
                        <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent transition-all duration-500"></div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="sticky top-24"
            >
              <div className="relative">
                {/* خلفية زخرفية للنموذج */}
                <div
                  className="absolute -inset-1 bg-gradient-to-r from-red-600 via-red-500 to-red-400 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"
                  aria-hidden="true"
                ></div>

                {/* النموذج */}
                <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                  {/* رأس النموذج */}
                  <div className="bg-gradient-to-r from-red-600 to-red-500 p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold">احجز موعدك الآن</h3>
                        <p className="text-red-100 mt-1">
                          اختر الخدمة المطلوبة واملأ بياناتك وسيتم التواصل معك
                          لتأكيد الموعد
                        </p>
                      </div>
                      <div className="hidden md:block">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                          <FaTooth className="text-xl" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* محتوى النموذج */}
                  <div className="p-6 md:p-8 pt-10">
                    <BookingForm />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
