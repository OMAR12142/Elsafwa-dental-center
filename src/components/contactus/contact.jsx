"use client";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

export default function ContactSection() {
  const whatsappUrl = `https://wa.me/201002414953?text=${encodeURIComponent(
    "مرحبا، أود حجز موعد في مركز الصفوة"
  )}`;

  const contactCards = [
    {
      icon: <FaPhoneAlt />,
      title: "الهاتف",
      content: (
        <div className="flex flex-col gap-1">
          <a
            href="tel:+201002414953"
            className="hover:text-[#ED1C24] transition-colors"
          >
            +20 100 2414953
          </a>
          <a
            href="tel:0403337526"
            className="hover:text-[#ED1C24] transition-colors"
          >
            040/3337526
          </a>
        </div>
      ),
    },
    {
      icon: <FaEnvelope />,
      title: "البريد الإلكتروني",
      content: (
        <a
          href="mailto:alsafwa.dentalcenter@gmail.com"
          className="hover:text-[#ED1C24] transition-colors break-all"
        >
          alsafwa.dentalcenter@gmail.com
        </a>
      ),
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "العنوان",
      content: (
        <a
          href="https://maps.google.com/?q=مركز+الصفوة+لطب+الاسنان+طنطا"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline font-bold"
        >
          شارع درب الإبشيهي متفرع من شارع المديرية
        </a>
      ),
    },
    {
      icon: <FaClock />,
      title: "ساعات العمل",
      content: "٢ مساءً – ٩ مساءً",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-20 px-4 font-[Cairo] overflow-hidden">
      {/* عنوان الصفحة */}
      <header className="text-center mb-12">
        <h2 className="text-[#ED1C24] text-4xl md:text-5xl font-extrabold mb-4">
          تواصل معنا
        </h2>
        <div className="w-24 h-1.5 bg-[#ED1C24] mx-auto rounded-full mb-6"></div>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed px-4">
          نحن هنا للإجابة على أسئلتك وحجز مواعيدك بسهولة. تواصل معنا عبر أي من الوسائل التالية.
        </p>
      </header>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* جدول المواعيد */}
          <div className="order-2 lg:order-1">
            <div className="bg-white border border-gray-100 rounded-[2rem] shadow-xl overflow-hidden transition-all hover:shadow-2xl">
              <div className="bg-[#ED1C24] p-6 text-center">
                <h3 className="text-white text-xl font-bold flex items-center justify-center gap-2">
                  <FaClock /> مواعيد العيادة
                </h3>
              </div>
              <table className="w-full text-center">
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-50">
                    <td className="py-5 px-4 font-bold bg-gray-50/50 w-1/2">السبت – الأربعاء</td>
                    <td className="py-5 px-4">٢ مساءً – ٩ مساءً</td>
                  </tr>
                  <tr className="border-b border-gray-50 text-blue-600 font-medium">
                    <td className="py-5 px-4 font-bold bg-blue-50/30">وقت الحجز</td>
                    <td className="py-5 px-4">١٢ ظهرًا – ٢ ظهرًا</td>
                  </tr>
                  <tr>
                    <td className="py-5 px-4 font-bold bg-red-50/30">الخميس والجمعة</td>
                    <td className="py-5 px-4 text-red-500 font-extrabold">إجازة</td>
                  </tr>
                </tbody>
              </table>
              
              {/* زر واتساب السريع */}
              <div className="p-6 bg-gray-50/50 flex justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#25D366] text-white font-bold rounded-2xl shadow-lg hover:bg-[#00ff4c] transition-all transform hover:-translate-y-1"
                >
                  <FaWhatsapp size={24} />
                  احجز الآن عبر واتساب
                </a>
              </div>
            </div>
          </div>

          {/* كروت بيانات التواصل */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 order-1 lg:order-2">
            {contactCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-100 rounded-3xl shadow-md p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group"
              >
                <div className="text-[#ED1C24] text-4xl mb-4 p-4 bg-red-50 rounded-2xl group-hover:bg-[#ED1C24] group-hover:text-white transition-all">
                  {card.icon}
                </div>
                <h4 className="font-extrabold text-xl mb-2 text-gray-800">{card.title}</h4>
                <div className="text-gray-600 font-medium leading-relaxed">
                  {card.content}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}