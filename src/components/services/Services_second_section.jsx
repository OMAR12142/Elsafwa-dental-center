import React from 'react';
import Image from 'next/image';

export default function Services_second_section() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row items-center gap-12">
        
        {/* المحتوى النصي */}
        <div className="md:w-3/5 lg:w-[65%] order-2 md:order-1">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            صحتك تبدأ عندنا!
          </h2>
          <h3 className="text-2xl md:text-3xl mt-6 font-bold text-[#ED1C24] leading-relaxed">
            "معاك خطوة بخطوة… عشان ابتسامتك تكتمل"
          </h3>
          <p className="mt-6 text-gray-700 text-lg leading-relaxed">
            في مركز الصفوة لطب الاسنان، نحن نحرص على أن تكون رحلتك العلاجية واضحة ومريحة منذ البداية وحتى اكتمال العلاج. نعمل على شرح كل خطوة من خطة العلاج بشكل مبسط، سواء كان الأمر يتعلق بحشوات الأسنان، علاج اللثة، التقويم، أو التجميل. نستخدم أحدث الأجهزة والتقنيات لضمان أفضل النتائج مع الحفاظ على أعلى معايير التعقيم والسلامة. هدفنا هو علاج مشكلتك الحالية ومساعدتك على الحفاظ على صحة أسنانك وفمك على المدى الطويل، مع متابعة مستمرة حتى بعد انتهاء العلاج.
          </p>
        </div>

        {/* الصورة */}
<div className="md:w-2/5 flex justify-center items-center order-1 md:order-2">
  <div className="w-full max-w-md">
    <Image
      src="/images/hero/تجميل اسنانك مهمتنا.webp"
      alt="تجميل الأسنان في مركز الصفوة"
      width={500} // حط العرض التقريبي للصورة الأصلية
      height={400} // حط الطول التقريبي للصورة الأصلية
      className="w-full h-auto rounded-lg object-contain"
      priority
    />
  </div>
</div>
      </div>
    </section>
  );
}