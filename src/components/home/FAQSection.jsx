'use client';

import React, { useState } from "react";
import { FaPlus, FaMinus, FaTooth } from "react-icons/fa";

// يفضل مستقبلاً نقل هذه البيانات لملف lib/constants.js
const faqs = [
  { q: "ليه سناني بتصفر رغم إني بغسلها؟", a: " السبب غالبًا من العادات (شاي، قهوة، تدخين)، أو من طبيعة ميناء الأسنان اللي بتكون أغمق عند بعض الناس. الحل: تنظيف جير وتلميع، ولو محتاج درجة أعلى ممكن تبييض." },
  { q: "إيه أحسن معجون أستخدمه؟", a: " مفيش معجون واحد أحسن للكل، الأهم يكون فيه فلورايد مكافح للتسوس. لو عندك مشكلة معينة (حساسية – تبييض – لثة) فيه أنواع مخصوصة بنحددها حسب حالتك.." },
  { q: "ليه الخدمات عندكو اسعارها غالية كدا؟", a: "في مركز الصفوة بنحرص إن الخدمة اللي بنقدمها تبقى بأعلى جودة وأمان. وعشان كدا بنستخدم خامات وأدوات أصلية ومعقمة 100%. وبنضمنلك إن العلاج اللي بيتعمل هنا معمول بطريقة علمية صحيحة عشان يعيش معاك أطول فترة ممكنة..يعني حضرتك مش بتدفع في حشوة أو تركيبة النهارده بس، إنت بتستثمر في راحة وصحة فمك على المدى الطويل.." },
  { q: "هل فيه خطورة من بنج الأسنان", a: "معظم الناس بياخدوا البنج الموضعي بأمان تام. المشاكل بتحصل بس عند اللي عندهم حساسية معينة أو مشاكل قلبية خطيرة، وعشان كده دايمًا بنسأل على التاريخ المرضي كويس جداً لكل مريض داخل العيادة." },
  { q: "ليه لازم أعمل تنظيف جير كل فترة؟", a: "الجير بيتكون من ترسيب الأملاح والبكتيريا على الأسنان، ومهما فرّشت مش بيتشال بالفرشاة. تراكمه بيعمل التهاب لثة ورائحة مش كويسة، وعشان كده لازم يتشال كل 6 شهور – سنة.." },
  { q: "ما هو أفضل عمر لبدء تقويم الأسنان؟", a: "أفضل عمر بين 10 و14 سنة، لكن يمكن في أي عمر حسب الحالة." },
  { q: "أعرف منين إني محتاج تقويم ؟", a: " لو لاحظت أي مشكلة في انتظام الأسنان أو في العضة. أشهر العلامات: 1️⃣ الأسنان مزدحمة فوق بعض أو في فراغات كبيرة بينهم. 2️⃣ العضة مش مظبوطة. 3️⃣ الأسنان مش راكبة صح. 4️⃣ في مشاكل في شكل الابتسامة.. طبعًا القرار النهائي بيكون بعد الفحص." },
  { q: "هل زراعة الأسنان والتركيبات تدوم مدي الحياة ؟", a: "مع العناية الجيدة والمتابعة في مركز الصفوة، يمكن أن تدوم أكثر من 20 عامًا، وهي تعوض وظيفة وجمال السن بنسبة كبيرة جدًا." },
  { q: "هل الحشو أو حشو العصب مؤلمين؟", a: "لا، كل الإجراءات بتتم تحت تأثير التخدير الموضعي، وبمركز الصفوة نضمن لك الراحة التامة أثناء جميع مراحل العلاج." },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-12">
          <FaTooth className="text-[#1A237E] text-2xl" />
          <h2 className="text-3xl font-bold text-[#ED1C24]">الأسئلة الشائعة</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-right text-lg font-bold text-gray-800 hover:bg-gray-50 transition-colors"
              >
                <span className="ml-4">{faq.q}</span>
                <span className="flex-shrink-0">
                  {openId === index ? (
                    <FaMinus className="text-[#ED1C24]" />
                  ) : (
                    <FaPlus className="text-[#1A237E]" />
                  )}
                </span>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openId === index 
                    ? "max-h-[500px] opacity-100 border-t border-gray-100" 
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 py-5 bg-gray-50 text-gray-600 leading-relaxed text-md">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}