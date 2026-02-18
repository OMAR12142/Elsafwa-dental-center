import ContactSection from "@/src/components/contactus/contact";
import Map from "@/src/components/home/Location";
import React from "react";

// 1. إضافة الـ Metadata الخاصة بصفحة التواصل (Bilingual)
export const metadata = {
  title: "تواصل معنا | Contact Us",
  description:
    "تواصل مع مركز الصفوة لطب الأسنان بطنطا. احجز موعدك الآن للاستشارة، وتعرف على موقعنا الجغرافي وأرقام التواصل. نحن في انتظاركم لتقديم أفضل رعاية لابتسامتكم.",
  keywords: [
    "حجز موعد أسنان طنطا",
    "رقم تليفون مركز الصفوة",
    "عنوان دكتور محمد حلمي",
    "Contact El-Safwa Dental",
    "عيادة أسنان شارع المديرية",
    "مواعيد مركز الصفوة",
  ],
  alternates: {
    canonical: "/contact",
  },
};

const page = () => {
  return (
    <main className="mt-20 bg-white">
      <ContactSection />

      {/* سيكشن الخريطة والموقع الجغرافي */}
      <Map />
    </main>
  );
};

export default page;
