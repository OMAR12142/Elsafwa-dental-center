import AboutusFirst from "@/src/components/aboutus/Aboutus_frist_section";
import Aboutdoctor from "@/src/components/aboutus/AboutDoctor";
import Maindoctor from "@/src/components/aboutus/Aboutus_third_section";
import Doctorintv from "@/src/components/aboutus/DoctorInTv";
import React from "react";

export const metadata = {
  title: "من نحن | About Us",
  description:
    "تعرف على مركز الصفوة لطب الأسنان ومسيرة الدكتور محمد حلمي الحسيني، خبرة أكثر من 20 عاماً في جراحة وتجميل الأسنان والظهور الإعلامي المتميز.",
  keywords: [
    "دكتور محمد حلمي الحسيني",
    "عن مركز الصفوة",
    "تاريخ مركز الصفوة",
    "خبرة دكتور محمد حلمي",
    "افضل دكتور اسنان في طنطا",
    "عيادة الصفوة طنطا",
  ],
  alternates: {
    canonical: "/about",
  },
};

const AboutPage = () => {
  return (
    <main className="pt-20 bg-white">
      <AboutusFirst />

      <Aboutdoctor />

      <Maindoctor />

      <Doctorintv />
    </main>
  );
};

export default AboutPage;
