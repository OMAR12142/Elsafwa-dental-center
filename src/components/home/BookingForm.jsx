'use client'; // ضروري جداً لاستخدام الـ Hooks والـ window

import { useState } from "react";
import { FaWhatsapp, FaUser, FaPhone, FaTooth } from "react-icons/fa";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    "جراحات الفم",
    "حشو العصب",
    "تقويم الأسنان",
    "زراعة الأسنان",
    "علاج اللثة",
    "تبييض الأسنان",
    "التركيبات الثابتة والمتحركة",
    "طب أسنان الأطفال"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    const { name, phone, service } = formData;
    
    if (!name || !phone || !service) {
      alert("من فضلك املأ كل البيانات المطلوبة");
      return;
    }

    setIsSubmitting(true);

    const message = `👋 مرحباً،
أنا ${name}
📱 رقم الهاتف: ${phone}
🦷 الخدمة المطلوبة: ${service}

أرغب في حجز موعد في مركز الصفوة لطب الأسنان`;

    const whatsappNumber = "201002414953"; 
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // في Next.js يفضل التأكد من أن الكود يعمل في المتصفح قبل استخدام window
    setTimeout(() => {
      if (typeof window !== "undefined") {
        window.open(whatsappUrl, "_blank");
      }
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 py-10 px-6 sm:px-8 rounded-3xl shadow-xl border border-gray-100 w-full max-w-xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-[#ED1C24] mb-2">
          احجز موعدك الآن
        </h2>
        <p className="text-gray-600 text-base">
          سيتم توجيهك للمحادثة المباشرة عبر الواتساب لتأكيد الحجز
        </p>
      </div>

      <div className="space-y-5">
        {/* الاسم */}
        <div className="relative">
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            <FaUser />
          </div>
          <input
            type="text"
            name="name"
            placeholder="الاسم بالكامل"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-4 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ED1C24]/50 focus:border-[#ED1C24] transition-all bg-white text-right"
          />
        </div>

        {/* الهاتف */}
        <div className="relative">
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            <FaPhone />
          </div>
          <input
            type="tel"
            name="phone"
            placeholder="رقم الهاتف"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-4 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ED1C24]/50 focus:border-[#ED1C24] transition-all bg-white text-right"
          />
        </div>

        {/* الخدمة */}
        <div className="relative">
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
            <FaTooth />
          </div>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full p-4 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ED1C24]/50 focus:border-[#ED1C24] transition-all bg-white appearance-none cursor-pointer text-right"
          >
            <option value="">اختر الخدمة المطلوبة</option>
            {services.map((service, index) => (
              <option key={index} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`w-full p-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 text-white ${
            isSubmitting 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-[#ED1C24] hover:bg-[#d01920] shadow-md hover:shadow-lg active:scale-95'
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              جاري التحميل...
            </>
          ) : (
            <>
              <FaWhatsapp className="text-2xl" />
              تأكيد الحجز عبر واتساب
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default BookingForm;