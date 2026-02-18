"use client";

import React, { useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function Mobilemenu({ isShowmenu, setisShowmenu }) {
  const pathname = usePathname();
  const menuRef = useRef(null);
  const closeBtnRef = useRef(null);

  const navLinks = [
    { name: "الرئيسية", path: "/" },
    { name: "خدماتنا", path: "/services" },
    { name: "حالات قبل وبعد", path: "/cases" },
    { name: "من نحن", path: "/about" },
    { name: "تواصل معنا", path: "/contact" },
  ];

  // منع الاسكرول لما المينيو مفتوح
  useEffect(() => {
    if (isShowmenu) {
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isShowmenu]);

  // Escape key يقفل المينيو
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setisShowmenu(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [setisShowmenu]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed top-0 right-0 z-[110] h-full w-[85%] max-w-[320px] 
bg-white shadow-2xl 
transition-transform duration-500 ease-in-out transform
${isShowmenu ? "translate-x-0" : "translate-x-full"}
`}
        aria-hidden="true"
        onClick={() => setisShowmenu(false)}
      />

      {/* Side Menu */}
      <div
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
        className={`fixed top-0 right-0 z-[110] h-full w-[85%] max-w-[320px] bg-white transition-transform duration-500 ease-in-out transform ${
          isShowmenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-2">
            <span className="text-[#ED1C24] font-black text-2xl">
              مركز الصفوة
            </span>

            <button
              ref={closeBtnRef}
              onClick={() => setisShowmenu(false)}
              aria-label="Close menu"
              className="p-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#ED1C24] rounded-lg"
            >
              <IoClose size={35} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;

                return (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      onClick={() => setisShowmenu(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center px-6 py-4 rounded-2xl text-lg font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-[#ED1C24] ${
                        isActive
                          ? "bg-[#ED1C24] text-white"
                          : "text-gray-800 bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
              <a
                href="https://wa.me/201002414953"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white rounded-2xl font-bold hover:bg-[#128C7E] transition-colors focus:outline-none focus:ring-2 focus:ring-[#25D366]"
              >
                <FaWhatsapp size={20} /> واتساب
              </a>
            </ul>
          </nav>

        </div>
      </div>
    </>
  );
}
