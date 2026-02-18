import { Tajawal } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ScrollButtons from "../components/layout/ScrollButtons";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata = {
  title: {
    // دمج اللغتين في العنوان الرئيسي
    default: "El-Safwa Dental Center | مركز الصفوة لطب الأسنان",
    template: "%s | El-Safwa Dental Center",
  },
  icons: {
    icon: "/icon.png", 
    shortcut: "/icon.png",
  },
  description:
    "El-Safwa Dental Center by Dr. Mohamed Helmy in Tanta. Specialized in Implants, Veneers, and Orthodontics. مركز الصفوة لطب وتجميل الأسنان بطنطا - دكتور محمد حلمي.",
  keywords: [
    "مركز الصفوة",
    "El-Safwa Dental",
    "عيادة أسنان طنطا",
    "Dental clinic Tanta",
    "زراعة أسنان",
    "Dental Implants Egypt",
    "تبييض أسنان",
    "Teeth Whitening",
    "هوليود سمايل",
    "Hollywood Smile",
    "دكتور محمد حلمي أسنان",
    "تقويم الأسنان",
    "حشو عصب",
    "Veneers Egypt",
  ],
  openGraph: {
    title: "El-Safwa Dental Center | مركز الصفوة لطب الأسنان",
    description:
      "Your journey to a perfect smile starts here. رحلتك لابتسامة مثالية تبدأ من هنا.",
    url: "https://elsafwa-dental.com",
    siteName: "El-Safwa Dental Center",
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body
        className={`${tajawal.className} antialiased bg-white text-gray-900 selection:bg-[#ED1C24] selection:text-white`}
      >
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ScrollButtons />
      </body>
    </html>
  );
}