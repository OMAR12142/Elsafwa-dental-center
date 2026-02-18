import React from "react";
import Image from "next/image";

export default function Home_third() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* النص على اليمين */}
        <div className="md:w-3/5 lg:w-[60%] order-2 md:order-1">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            أسنانك.. جوهرة صحتك وجمالك
          </h2>
          <h3 className="text-2xl md:text-3xl mt-6 font-bold text-[#ED1C24]">
            صحتك تبدأ عندنا
          </h3>
          <p className="mt-6 text-gray-700 text-lg leading-relaxed">
             الأسنان ليست مجرد أداة للمضغ أو جزء من مظهرنا الخارجي، بل هي أشبه
            بالجوهرة التي تعكس صحة الإنسان بالكامل. إهمال العناية بها قد يؤدي
            إلى مشكلات صحية تمتد إلى القلب والجهاز الهضمي، بينما الحفاظ عليها
            يمنحك ابتسامة مشرقة وثقة عالية في النفس. الفحص الدوري وتنظيف الأسنان
            بالطرق الصحيحة واستخدام الخيط الطبي والابتعاد عن العادات الضارة،
            كلها خطوات تحافظ على قوة أسنانك وجمالها لسنوات طويلة. تذكّر أن كل
            استثمار في صحة أسنانك اليوم هو استثمار في صحتك وجودة حياتك غدًا.
          </p>
        </div>

        {/* الصورة على الشمال */}
        <div className="md:w-2/5 flex justify-center items-center order-1 md:order-2">
          <div className="relative w-full max-w-sm aspect-square">
            <Image
              src="/images/hero/diamond.webp" // المسار المباشر من الـ public
              alt="صحة الأسنان كالجواهر"
              fill
              className="object-contain rounded-lg shadow-sm"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
