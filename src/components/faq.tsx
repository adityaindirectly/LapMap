'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'How accurate are the recommendations?',
    answer: 'Our algorithm uses a weighted scoring system across 15 factors including course, budget, usage patterns, and preferences. While no recommendation is perfect, we have helped over 150,000 students find laptops they love.',
  },
  {
    question: 'Do you get paid by laptop brands?',
    answer: 'No. We never accept money from manufacturers or retailers. Our recommendations are 100% algorithmic and unbiased. We believe in helping students make the best choice, period.',
  },
  {
    question: 'How often is the laptop data updated?',
    answer: 'We update our laptop database monthly with new releases, price changes, and student feedback. If a laptop is discontinued or a new model launches, it gets reflected quickly.',
  },
  {
    question: 'Can I trust the prices shown?',
    answer: 'Prices are based on official MRP and major retailer listings. Actual prices may vary by store, season, and available discounts. Always check current prices before purchasing.',
  },
  {
    question: 'What if I do not like the recommendations?',
    answer: 'You can retake the quiz with different answers or browse all laptops in our database. Use the filter and search features to find exactly what you need.',
  },
  {
    question: 'Is this only for Indian students?',
    answer: 'While our prices are in INR and focused on the Indian market, the recommendations apply to any student worldwide. Check local pricing and availability in your region.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-24">
      <div className="container-padding max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground text-lg">
            Got questions? We have answers.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                'rounded-2xl border bg-card overflow-hidden transition-all duration-200',
                openIndex === i && 'shadow-md'
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-sm sm:text-base">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200',
                    openIndex === i && 'rotate-180'
                  )}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}