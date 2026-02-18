import React from "react";
import Frist_section from "../components/home/Frist_section";
import SecondSection from "../components/home/Second_section";
import Home_third from "../components/home/Third_section";
import Map from "../components/home/Location";
import FAQSection from "../components/home/FAQSection";
import BeforeAfterSlider from "../components/BeforeAfterSlider/BeforeAfterSlider";
import VideoReviewsSlider from "../components/beforeandafter/VideoReviewsSlider";

export const metadata = {
  title: "Elsafwa Dental Center - مركز الصفوة لطب الأسنان بطنطا",
  description: "اكتشف خدمات مركز الصفوة لطب الأسنان بطنطا. تجميل، زراعة، وتقويم الأسنان بأحدث التقنيات مع دكتور محمد حلمي. شاهد نتائج حالاتنا وآراء مرضانا.",
  alternates: {
    canonical: "/", 
  }
};

const Home = () => {
  return (
    <main className="flex flex-col w-full min-h-screen">
      <Frist_section />

      <BeforeAfterSlider />

      <SecondSection />

      <VideoReviewsSlider />

      <Map />

      <Home_third />

      <FAQSection />
    </main>
  );
};

export default Home;