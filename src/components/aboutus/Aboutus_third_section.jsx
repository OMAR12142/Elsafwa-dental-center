'use client';

import React, { useState, useEffect } from "react";
import { FaTooth, FaYoutube, FaHeart, FaPlay, FaExternalLinkAlt, FaShareAlt, FaRegClock } from "react-icons/fa";

export default function Maindoctor() {
  const videoData = {
    title: "لقاء الدكتور محمد حلمي الحسيني على قناة الصحة والجمال",
    channel: "الصحة والجمال",
    description: "يوضح الدكتور محمد حلمي الحسيني أبرز المفاهيم الخاطئة والشائعة بين المرضى حول صحة الفم والأسنان، ويقدم تصحيحًا علميًا مبنيًا على الخبرة والممارسة الطبية الحديثة.",
    videoId: "QJURr4tm5Nk",
    duration: "18:45",
  };

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  const shareVideo = () => {
    const url = `https://www.youtube.com/watch?v=${videoData.videoId}`;
    if (navigator.share) {
      navigator.share({
        title: videoData.title,
        text: videoData.description,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      alert("تم نسخ رابط الفيديو!");
    }
  };

  return (
    <section
      className="relative bg-gradient-to-br from-[#fefefe] via-blue-50/20 to-[#f5f5f5] py-16 sm:py-24 px-2 overflow-hidden"
      dir="rtl"
    >
      {/* Decorative Icons */}
      <div className="absolute top-10 right-10 w-20 h-20 text-[#ED1C24]/5 -rotate-12 hidden md:block">
        <FaTooth className="w-full h-full" />
      </div>
      <div className="absolute bottom-10 left-10 w-16 h-16 text-[#1A237E]/5 rotate-12 hidden md:block">
        <FaHeart className="w-full h-full" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center mb-12 w-full">
          <div className="inline-flex items-center gap-3 mb-4 bg-white/50 px-6 py-2 rounded-full border border-gray-100 shadow-sm">
            <FaYoutube className="text-[#ED1C24] text-xl" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
              في لقاء تلفزيوني
            </h2>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {" "}
            في لقاء تلفزيوني على قناة الصحة والجمال، يوضح الدكتور محمد حلمي
            الحسيني أبرز المفاهيم الخاطئة والشائعة بين المرضى حول صحة الفم
            والأسنان، ويقدم تصحيحًا علميًا مبنيًا على الخبرة والممارسة الطبية
            الحديثة.
          </p>
        </div>
        {/* Video Card Container - هنا تم ضبط الـ Width */}
        <div className="w-full shadow-2xl rounded-[2rem] overflow-hidden bg-white border border-gray-100 transition-transform duration-500 hover:scale-[1.005]">
          {/* Video Player Header */}
          <div className="bg-gradient-to-r from-[#1A237E] to-[#303f9f] p-4 sm:p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <FaPlay className="text-white text-sm" />
              </div>
              <div className="text-right">
                <h3 className="text-white font-bold text-base sm:text-lg md:text-xl leading-tight line-clamp-1">
                  {videoData.title}
                </h3>
                <span className="text-white/80 text-sm">
                  {videoData.channel}
                </span>
              </div>
            </div>

            {/* Share Button (Desktop) */}
            <button
              onClick={shareVideo}
              className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl transition-colors text-sm"
            >
              <FaShareAlt />
              مشاركة
            </button>
          </div>

          {/* Main Video Frame */}
          <div className="relative aspect-video bg-black">
            {!isVideoLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
                <div className="w-12 h-12 border-4 border-[#ED1C24] border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoData.videoId}?rel=0&showinfo=0`}
              title={videoData.title}
              onLoad={() => setIsVideoLoaded(true)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
            {/* Duration Badge */}
            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white px-3 py-1 rounded-lg text-sm flex items-center gap-2">
              <FaRegClock className="text-xs" />
              {videoData.duration}
            </div>
          </div>

          {/* Info Footer */}
          <div className="p-6 sm:p-8 bg-white text-right">
            <p className="text-gray-600 text-lg leading-relaxed">
              {videoData.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}