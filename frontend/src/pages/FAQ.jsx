import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ChevronDown, MessageCircle } from 'lucide-react';

const faqs = [
  { id: 1, question: "What is the admission procedure for international students?", answer: "International students must first submit their equivalent academic transcripts and English proficiency test scores (IELTS/TOEFL). The system will automatically guide them to the Visa assistance module upon provisional acceptance." },
  { id: 2, question: "Are hostel accommodations guaranteed?", answer: "Hostel rooms are allocated on a first-come, first-served basis. AI agents should encourage leads to apply early if they require accommodation, as we only have capacity for 60% of the incoming batch." },
  { id: 3, question: "Can the application fee be waived?", answer: "Yes, candidates who secure above 95% in their higher secondary exams are eligible for an application fee waiver. The AI agent can automatically apply promo code MERIT95 during the checkout flow." },
  { id: 4, question: "How does the placement cell work?", answer: "Our dedicated placement cell begins training students from the 3rd year. We have a 92% placement rate with top recruiters including Google, Microsoft, and Amazon. The average package is $15,000 per annum." },
  { id: 5, question: "Is there an EMI option for fee payment?", answer: "Yes, we have partnered with 3 major banks to provide 0% interest EMI options up to 12 months. Leads can be redirected to the financial aid portal." },
];

const FAQ = () => {
  const [openId, setOpenId] = useState(1);

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8">
      <div className="flex justify-between items-center bg-gradient-to-r from-[rgba(20,21,35,0.8)] to-[rgba(10,11,16,0.8)] border border-glass-border p-8 rounded-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-accent-blue/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10 w-2/3">
          <h1 className="text-3xl font-bold mb-3 flex items-center gap-3">
             <MessageCircle className="text-accent-blue w-8 h-8" /> 
             Dynamic FAQ Database
          </h1>
          <p className="text-secondary leading-relaxed">
            These questions and answers are fed directly into the AI Voice Agent's context window. 
            Keep them updated to ensure the agent gives accurate answers to leads.
          </p>
        </div>
        <button className="btn-primary flex items-center gap-2 relative z-10">
           <Plus className="w-5 h-5" /> Add FAQ
        </button>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <motion.div 
            key={faq.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-panel overflow-hidden transition-all duration-300 ${openId === faq.id ? 'border-accent-blue/50 bg-[rgba(30,32,50,0.7)]' : 'hover:border-white/20'}`}
          >
            <button 
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              className="w-full flex justify-between items-center p-6 text-left"
            >
              <h3 className={`font-semibold text-lg pr-8 ${openId === faq.id ? 'text-blue-400' : 'text-white'}`}>
                 {faq.question}
              </h3>
              <div className={`w-8 h-8 rounded-full border border-glass-border flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${openId === faq.id ? 'rotate-180 bg-accent-blue text-white border-accent-blue' : 'text-secondary'}`}>
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>
            
            <AnimatePresence>
              {openId === faq.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <div className="p-6 pt-0 text-secondary leading-relaxed border-t border-glass-border/30 mt-2 bg-black/10">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
