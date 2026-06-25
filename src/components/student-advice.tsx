'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Lightbulb, Gamepad2, Monitor, Apple, Wrench } from 'lucide-react'

const tips = [
  {
    icon: Gamepad2,
    title: 'Gaming Laptop Warning',
    description: 'Many students think they will game daily in college. In reality, coursework, clubs, internships and social life leave far less gaming time than expected.',
    variant: 'warning' as const,
  },
  {
    icon: Monitor,
    title: 'Refresh Rate Advice',
    description: '120Hz is nice to have, but anything above it is usually unnecessary for most college students. Do not overspend solely for higher refresh rates.',
    variant: 'info' as const,
  },
  {
    icon: Apple,
    title: 'MacBook Advice',
    description: 'MacBooks offer excellent battery life and longevity, but check software compatibility for your course before purchasing.',
    variant: 'info' as const,
  },
  {
    icon: Wrench,
    title: 'Engineering Advice',
    description: 'Prioritize RAM, battery life and reliability over flashy specifications. A ThinkPad or similar workhorse will serve you better.',
    variant: 'warning' as const,
  },
]

export function StudentAdvice() {
  return (
    <section className="py-24 bg-gradient-to-b from-primary/5 to-background">
      <div className="container-padding max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-4">
            <Lightbulb className="h-4 w-4" />
            Student Advice
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Smart Tips Before You Buy</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Insights gathered from thousands of student experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border bg-card relative overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full" />
              <div className="relative z-10">
                <div className={cn(
                  'h-12 w-12 rounded-xl flex items-center justify-center mb-4',
                  tip.variant === 'warning' ? 'bg-amber-500/10' : 'bg-primary/10'
                )}>
                  <tip.icon className={cn(
                    'h-6 w-6',
                    tip.variant === 'warning' ? 'text-amber-500' : 'text-primary'
                  )} />
                </div>
                <h3 className="font-semibold mb-2">{tip.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

