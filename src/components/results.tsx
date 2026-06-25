'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  BarChart3,
  Check,
  ChevronDown,
  Cpu,
  Gauge,
  Laptop,
  Share2,
  Weight,
  Zap,
  Monitor,
  Usb,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { getRecommendations } from '@/lib/recommendations'
import { formatPrice, mapCourseToLabel } from '@/lib/utils'
import { laptops } from '@/data/laptops'
import { StudentAdvice } from '@/components/student-advice'
import type { QuizAnswers, ScoredLaptop } from '@/types'

interface ResultsProps {
  answers: Partial<QuizAnswers>
  onRestart: () => void
}

export function Results({ answers, onRestart }: ResultsProps) {
  const recommendations = useMemo(() => getRecommendations(answers), [answers])
  const [selectedCompare, setSelectedCompare] = useState<string[]>([])
  const [showCompare, setShowCompare] = useState(false)
  const [expandedDetails, setExpandedDetails] = useState<string | null>(null)

  const toggleCompare = (id: string) => {
    setSelectedCompare((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(0, 3)
    )
  }

  const handleShare = async () => {
    const text = `I got ${recommendations[0]?.matchPercentage}% match with the ${recommendations[0]?.name} on College Laptop Finder! Find yours:`
    if (navigator.share) {
      await navigator.share({ title: 'College Laptop Finder', text, url: window.location.href })
    } else {
      await navigator.clipboard.writeText(window.location.href)
    }
  }

  const compareLaptops = laptops.filter((l) => selectedCompare.includes(l.id))

  if (showCompare && compareLaptops.length > 0) {
    return (
      <CompareView
        laptops={compareLaptops}
        onBack={() => setShowCompare(false)}
        answers={answers}
      />
    )
  }

  return (
    <div className="min-h-screen">
      <div className="border-b bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container-padding max-w-6xl mx-auto py-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={onRestart} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Start Over
          </Button>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {mapCourseToLabel(answers.course || '')}
            </span>
            <Button variant="ghost" size="icon" onClick={handleShare} className="rounded-full">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container-padding max-w-6xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/10 text-primary font-semibold text-lg mb-4 border border-primary/20"
          >
            <Gauge className="h-5 w-5" />
            {recommendations[0]?.matchPercentage}% Match
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-3">Recommended For You</h2>
          <p className="text-muted-foreground">Top 5 laptops based on your preferences</p>
        </motion.div>

        <div className="space-y-6">
          {recommendations.map((laptop, i) => (
            <motion.div
              key={laptop.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border bg-card overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="lg:w-48 h-32 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center shrink-0">
                    <Laptop className="h-12 w-12 text-primary/40" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="text-xl font-bold">{laptop.name}</h3>
                          <Badge variant={laptop.matchPercentage >= 85 ? 'success' : laptop.matchPercentage >= 70 ? 'default' : 'warning'}>
                            {laptop.matchPercentage}% Match
                          </Badge>
                        </div>
                        <p className="text-2xl font-bold text-primary mt-1">
                          {formatPrice(laptop.price)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-4">
                      <Spec icon={Weight} label="Weight" value={`${laptop.weight}kg`} />
                      <Spec icon={Zap} label="Battery" value={`${laptop.batteryScore}/10`} />
                      <Spec icon={Cpu} label="Performance" value={`${laptop.performanceScore}/10`} />
                      <Spec icon={Gauge} label="Gaming" value={`${laptop.gamingScore}/10`} />
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex flex-wrap gap-1.5">
                        {laptop.pros.slice(0, 3).map((pro, j) => (
                          <span key={j} className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                            <Check className="h-3 w-3" /> {pro}
                          </span>
                        ))}
                      </div>
                      {laptop.cons.slice(0, 2).map((con, j) => (
                        <p key={j} className="text-xs text-muted-foreground">- {con}</p>
                      ))}
                    </div>

                    {expandedDetails === laptop.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="border-t pt-4 mt-4 space-y-2"
                      >
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <Detail label="Processor" value={laptop.processor} />
                          <Detail label="RAM" value={laptop.ram} />
                          <Detail label="Storage" value={laptop.storage} />
                          <Detail label="GPU" value={laptop.gpu} />
                          <Detail label="Display" value={laptop.display} />
                          <Detail label="Screen Size" value={laptop.screenSize} />
                          <Detail label="Refresh Rate" value={`${laptop.refreshRate}Hz`} />
                          <Detail label="OS" value={laptop.os} />
                        </div>
                      </motion.div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setExpandedDetails(expandedDetails === laptop.id ? null : laptop.id)}
                        className="gap-2"
                      >
                        {expandedDetails === laptop.id ? 'Less Details' : 'View Details'}
                        <ChevronDown className={`h-4 w-4 transition-transform ${expandedDetails === laptop.id ? 'rotate-180' : ''}`} />
                      </Button>
                      <Button
                        variant={selectedCompare.includes(laptop.id) ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => toggleCompare(laptop.id)}
                      >
                        {selectedCompare.includes(laptop.id) ? 'Selected' : 'Compare'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedCompare.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
          >
            <Button
              size="lg"
              onClick={() => setShowCompare(true)}
              className="shadow-2xl gap-2"
            >
              <BarChart3 className="h-5 w-5" />
              Compare {selectedCompare.length} Laptops
            </Button>
          </motion.div>
        )}

        <StudentAdvice />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-12"
        >
          <Button variant="outline" size="lg" onClick={onRestart} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Retake Quiz
          </Button>
        </motion.div>
      </div>
    </div>
  )
}

function Spec({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
      <div>
        <p className="text-muted-foreground text-xs">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className="font-medium text-sm">{value}</p>
    </div>
  )
}

function CompareView({
  laptops,
  onBack,
  answers,
}: {
  laptops: ScoredLaptop[]
  onBack: () => void
  answers: Partial<QuizAnswers>
}) {
  return (
    <div className="min-h-screen">
      <div className="border-b bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container-padding max-w-6xl mx-auto py-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </Button>
        </div>
      </div>

      <div className="container-padding max-w-6xl mx-auto py-12">
        <h2 className="text-3xl font-display font-bold mb-8">Compare Laptops</h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr>
                <th className="text-left p-4 w-40" />
                {laptops.map((l) => (
                  <th key={l.id} className="p-4 text-left">
                    <div className="h-20 w-full rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-3">
                      <Laptop className="h-8 w-8 text-primary/40" />
                    </div>
                    <h3 className="font-bold text-sm">{l.name}</h3>
                    <p className="text-primary font-bold">{formatPrice(l.price)}</p>
                    <Badge variant="success" className="mt-1">{l.matchPercentage}% Match</Badge>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { icon: Weight, label: 'Weight', key: 'weight' as const, fmt: (v: any) => `${v}kg` },
                { icon: Zap, label: 'Battery Score', key: 'batteryScore' as const, fmt: (v: any) => `${v}/10` },
                { icon: Cpu, label: 'Performance', key: 'performanceScore' as const, fmt: (v: any) => `${v}/10` },
                { icon: Gauge, label: 'Gaming Score', key: 'gamingScore' as const, fmt: (v: any) => `${v}/10` },
                { icon: Monitor, label: 'Display', key: 'display' as const, fmt: (v: any) => v },
                { icon: Monitor, label: 'Refresh Rate', key: 'refreshRate' as const, fmt: (v: any) => `${v}Hz` },
                { icon: Cpu, label: 'Processor', key: 'processor' as const, fmt: (v: any) => v },
                { icon: Cpu, label: 'RAM', key: 'ram' as const, fmt: (v: any) => v },
                { icon: Cpu, label: 'Storage', key: 'storage' as const, fmt: (v: any) => v },
                { icon: Cpu, label: 'GPU', key: 'gpu' as const, fmt: (v: any) => v },
                { icon: Usb, label: 'Ports', key: 'ports' as const, fmt: (v: any) => v.join(', ') },
                { icon: Monitor, label: 'Screen Size', key: 'screenSize' as const, fmt: (v: any) => v },
                { icon: Laptop, label: 'OS', key: 'os' as const, fmt: (v: any) => v === 'macos' ? 'macOS' : 'Windows' },
              ].map((row, i) => (
                <tr key={i} className="border-t">
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <row.icon className="h-4 w-4 text-muted-foreground" />
                      {row.label}
                    </div>
                  </td>
                  {laptops.map((l) => (
                    <td key={l.id} className="p-4 text-sm">
                      {row.fmt(l[row.key])}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t">
                <td className="p-4 font-medium">Pros</td>
                {laptops.map((l) => (
                  <td key={l.id} className="p-4">
                    <ul className="space-y-1">
                      {l.pros.slice(0, 3).map((p, j) => (
                        <li key={j} className="text-xs text-emerald-600 dark:text-emerald-400 flex items-start gap-1">
                          <Check className="h-3 w-3 mt-0.5 shrink-0" /> {p}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr className="border-t">
                <td className="p-4 font-medium text-destructive">Cons</td>
                {laptops.map((l) => (
                  <td key={l.id} className="p-4">
                    <ul className="space-y-1">
                      {l.cons.slice(0, 3).map((c, j) => (
                        <li key={j} className="text-xs text-muted-foreground flex items-start gap-1">
                          - {c}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}