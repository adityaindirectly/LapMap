'use client'

import { motion } from 'framer-motion'
import { FileText, Lightbulb, Laptop, ThumbsUp } from 'lucide-react'

const steps = [
  {
    icon: FileText,
    title: 'Answer 15 Questions',
    description: 'Tell us about your course, budget, preferences, and lifestyle.',
  },
  {
    icon: Lightbulb,
    title: 'Smart Analysis',
    description: 'Our algorithm weighs every factor to find your perfect match.',
  },
  {
    icon: Laptop,
    title: 'Get Recommendations',
    description: 'Receive 5 hand-picked laptops with match scores and details.',
  },
  {
    icon: ThumbsUp,
    title: 'Compare & Choose',
    description: 'Side-by-side comparison helps you make the final decision.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-muted/50">
      <div className="container-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Three simple steps to find your ideal college laptop
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-4 p-6"
            >
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </div>
              </div>
              <h3 className="font-semibold text-lg">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}