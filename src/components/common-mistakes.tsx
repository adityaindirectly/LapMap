'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Cpu, Monitor, DollarSign } from 'lucide-react'

const mistakes = [
  {
    icon: Cpu,
    title: 'Over-specifying on CPU',
    description: 'Most students do not need an i9 or top-tier processor. An i5 or Ryzen 5 is plenty for 90% of college work.',
  },
  {
    icon: Monitor,
    title: 'Ignoring Display Quality',
    description: 'You will stare at this screen for 4+ hours daily. A good display matters more than raw specs.',
  },
  {
    icon: DollarSign,
    title: 'Buying Too Cheap',
    description: 'A ₹35,000 laptop will struggle by year two. Invest in a ₹50,000-80,000 range for longevity.',
  },
  {
    icon: AlertTriangle,
    title: 'Gaming Laptop Trap',
    description: 'Many students buy gaming laptops thinking they will game daily, but end up carrying a heavy, short-battery laptop for nothing.',
  },
]

export function CommonMistakes() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Common Mistakes Students Make</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Avoid these pitfalls when buying your college laptop
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mistakes.map((mistake, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-6 rounded-2xl border bg-card"
            >
              <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
                <mistake.icon className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{mistake.title}</h3>
                <p className="text-sm text-muted-foreground">{mistake.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}