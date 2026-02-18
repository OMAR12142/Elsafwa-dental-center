import React from 'react';
import { MapPin } from "lucide-react";

export default function Map() {
  return (
    <section className="py-16 px-4 text-center bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center items-center gap-2 mb-4">
          <MapPin className="text-[#ED1C24]" size={32} />
          <h2 className="text-3xl font-bold text-gray-800">موقع العيادة</h2>
        </div>
        
        <p className="mb-8 text-gray-600 text-lg leading-relaxed">
          تقدر تزورنا في: <br className="md:hidden" />
          <span className="font-semibold text-gray-800">طنطا - 12 شارع درب الإبشيهي متفرع من شارع المديرية - الدور الرابع</span>
        </p>

        <div className="w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
          <iframe
            title="عيادة الصفوة على الخريطة"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3424.123456789!2d30.999!3d30.789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQ3JzIwLjQiTiAzMMKwNTknNTYuNCJF!5e0!3m2!1sar!2seg!4v1234567890"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <a
          href="https://maps.google.com/?q=30.789,30.999" // حط الإحداثيات الحقيقية هنا
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 bg-[#ED1C24] hover:bg-[#d01920] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <MapPin size={20} />
          افتح على Google Maps
        </a>
      </div>
    </section>
  );
}