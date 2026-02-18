import Before_after from "@/src/components/beforeandafter/Cases";
import React from "react";

// 1. إضافة الـ Metadata الخاصة بصفحة الحالات (Bilingual)
export const metadata = {
  title: "حالات قبل وبعد | Before & After Cases",
  description:
    "شاهد نتائج عمليات تجميل وزراعة الأسنان في مركز الصفوة. صور حقيقية لابتسامات مرضانا قبل وبعد العلاج بأحدث التقنيات.",
  keywords: [
    "نتائج زراعة الأسنان",
    "قبل وبعد تجميل الأسنان",
    "Before and After Dentistry",
    "حالات مركز الصفوة",
    "ابتسامة هوليود قبل وبعد",
    "Hollywood Smile Results",
  ],
  alternates: {
    canonical: "/cases",
  },
};

const page = () => {
  return (
    // استخدام <main> لتعريف المحتوى الأساسي
    <main className="mt-20 bg-white">
      <Before_after />
    </main>
  );
};

export default page;
