import FAQSection from "@/src/components/home/FAQSection";
import Services_first_section from "@/src/components/services/Services_first_section";
import Services_second_section from "@/src/components/services/Services_second_section";
import React from "react";

export const metadata = {
  title: "خدماتنا | Our Services",
  description:
    "تعرف على الخدمات الطبية المتميزة في مركز الصفوة لطب الأسنان: زراعة الأسنان، تقويم الأسنان، تجميل الأسنان، وحشو العصب بأحدث التقنيات. رعاية متكاملة لابتسامتكم.",
  keywords: [
    "خدمات مركز الصفوة",
    "زراعة الأسنان طنطا",
    "Dental Implants",
    "تقويم الأسنان",
    "Orthodontics",
    "تبييض الأسنان",
    "Teeth Whitening",
    "علاج الجذور",
    "Root Canal Therapy",
    "تجميل الأسنان طنطا",
  ],
  alternates: {
    canonical: "/services",
  },
};

const page = () => {
  return (
    <main className="pt-20">
      <Services_first_section />

      <Services_second_section />

      <FAQSection />
    </main>
  );
};

export default page;
