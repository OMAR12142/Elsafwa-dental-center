"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { IoMenu } from "react-icons/io5";
import Mobilemenu from "./Mobilemenu";

export default function Header() {
  const pathname = usePathname();
  const [isShowmenu, setIsShowmenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "الرئيسية", path: "/" },
    { name: "الخدمات", path: "/services" },
    { name: "من نحن", path: "/about" },
    { name: "حالات قبل وبعد", path: "/cases" },
    { name: "تواصل معنا", path: "/contact" },
  ];

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50 
        transition-all duration-300
        ${isScrolled ? "bg-white shadow-md py-2" : "bg-white py-4"}
      `}
      role="banner"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#ED1C24] focus:ring-offset-2 rounded-lg"
          aria-label="العودة إلى الصفحة الرئيسية"
        >
          <Image
            src="/images/hero/logo.webp"
            alt="مركز الصفوة - شعار"
            width={160}
            height={64}
            priority
            className="h-12 sm:h-16 w-auto object-contain"
            quality={90}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="القائمة الرئيسية" className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-10">
            {navLinks.map(({ name, path }) => {
              const isActive = pathname === path;

              return (
                <li key={path}>
                  <Link
                    href={path}
                    aria-current={isActive ? "page" : undefined}
                    className={`
                      relative inline-block py-2 text-base lg:text-lg font-medium
                      transition-colors duration-300
                       focus:text-[#ED1C24]   rounded-md px-2
                      ${
                        isActive
                          ? "text-[#ED1C24] font-semibold"
                          : "text-gray-700 hover:text-[#ED1C24]"
                      }
                    `}
                  >
                    {name}
                    <span
                      className={`
                        absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#ED1C24]
                        transition-all duration-300 ease-out
                        ${isActive ? "w-3/4" : "w-0 group-hover:w-3/4"}
                      `}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <button
          className="md:hidden p-2 text-[#ED1C24] hover:bg-[#ED1C24]/10 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
          aria-label="فتح القائمة"
          aria-expanded={isShowmenu}
          aria-controls="mobile-menu"
          onClick={() => setIsShowmenu(true)}
        >
          <IoMenu size={32} aria-hidden="true" />
        </button>

        {/* Mobile Menu Component */}
        <Mobilemenu isShowmenu={isShowmenu} setisShowmenu={setIsShowmenu} />
      </div>
    </header>
  );
}
