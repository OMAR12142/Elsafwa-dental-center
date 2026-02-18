import React from "react";
import Link from "next/link"; // التغيير لـ Next Link
import {
  FaTeethOpen,
  FaSeedling,
  FaSmile,
  FaTooth,
  FaUserMd,
  FaChild,
} from "react-icons/fa";

export default function Services_first_section() {
  const services = [
    {
      title: "التقويم",
      desc: "تصحيح اصطفاف الأسنان للحصول على ابتسامة مثالية.",
      icon: <FaTeethOpen />,
    },
    {
      title: "جراحات الفم و الزراعة",
      desc: "تعويض الأسنان المفقودة بأحدث تقنيات الزراعة.",
      icon: <FaSeedling />,
    },
    {
      title: "الحشوات التجميلية",
      desc: "استعادة شكل ووظيفة الأسنان بمظهر طبيعي.",
      icon: <FaSmile />,
    },
    {
      title: " التركيبات الثابتة والمتحركة" ,
      desc: "تركيبات ثابتة تدوم طويلاً وتعيد الجمال لابتسامتك.",
      icon: <FaTooth />,
    },
    {
      title: "حشو العصب",
      desc: "الحفاظ على الأسنان المصابة ومعالجة الألم.",
      icon: <FaUserMd />,
    },
    {
      title: "طب أسنان الأطفال",
      desc: "رعاية خاصة بأسنان الأطفال لضمان نمو صحي وابتسامة جميلة.", // تم تحسين الوصف هنا
      icon: <FaChild />,
    },
  ];

  return (
    <section className="pt-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#ED1C24] relative inline-block">
            خدماتنا
          </h2>
          <div className="w-20 h-1 bg-[#ED1C24] mx-auto rounded-full"></div>

          <p className="mt-4 text-gray-600 text-lg">
            نقدم لك أفضل الخدمات بأحدث التقنيات الطبية
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <Link href="/cases" key={index} className="no-underline">
              <div
                className="bg-white p-8 rounded-3xl shadow-md cursor-pointer flex flex-col items-center text-center 
                transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:bg-[#ED1C24] group h-full"
              >
                <div
                  className="text-6xl text-[#ED1C24] mb-6 transition-all duration-500 
                  group-hover:text-white group-hover:rotate-[360deg] group-hover:scale-110"
                >
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-white transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-600 group-hover:text-white/90 leading-relaxed transition-colors duration-300">
                  {service.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}