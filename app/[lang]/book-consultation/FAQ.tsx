import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

type FAQProps = {
  faqs: { question: string; answer: string }[];
  lang: string;
};

const FAQ = ({ faqs, lang }: FAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mt-24">
      <h2 className="text-4xl font-bold mb-12 text-center text-blue-900">
        {lang === "ar" ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-blue-300 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-4 bg-gradient-to-r from-blue-100 to-blue-200 hover:bg-blue-300 transition-colors"
            >
              <span className="text-lg font-medium text-blue-800">{faq.question}</span>
              {openIndex === index ? (
                <ChevronUp className="h-5 w-5 text-blue-800" />
              ) : (
                <ChevronDown className="h-5 w-5 text-blue-800" />
              )}
            </button>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: openIndex === index ? "auto" : 0, opacity: openIndex === index ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="px-4 overflow-hidden"
            >
              <p className="text-lg text-blue-700 py-2">{faq.answer}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ; 