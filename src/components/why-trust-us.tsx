'use client'

import { motion } from 'framer-motion'
import { Brain, Users, RefreshCw, TrendingUp } from 'lucide-react'

const reasons = [
  {
    icon: Brain,
    title: 'Built for Students',
    description: 'Every recommendation is designed specifically for college life, not general consumers.',
  },
  {
    icon: Users,
    title: '150K+ Students Helped',
    description: 'We have guided over 150,000 students across India to find their perfect laptop.',
  },
  {
    icon: RefreshCw,
    title: 'Always Up to Date',
    description: 'Our dataset is updated monthly with the latest laptops, prices, and student reviews.',
  },
  {
    icon: TrendingUp,
    title: 'No Sponsored Results',
    description: 'We never take money from brands. Every recommendation is purely algorithmic.',
  },
]

export function WhyTrustUs() {
  return (
    <section className="py-24">
      <div className="container-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Why Trust Us?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We help students make informed laptop decisions without the marketing fluff
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border bg-card hover:shadow-lg transition-shadow"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <reason.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{reason.title}</h3>
              <p className="text-sm text-muted-foreground">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}