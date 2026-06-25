'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useQuizStore } from '@/store/quiz'
import type { QuizAnswers } from '@/types'

interface Question {
  id: keyof QuizAnswers
  title: string
  subtitle?: string
  options: { value: string; label: string }[]
}

const questions: Question[] = [
  {
    id: 'course',
    title: 'What course are you pursuing?',
    options: [
      { value: 'computer-science', label: 'Computer Science / IT' },
      { value: 'engineering', label: 'Engineering' },
      { value: 'business', label: 'Business / Commerce' },
      { value: 'design', label: 'Design / Architecture' },
      { value: 'arts', label: 'Arts / Humanities' },
      { value: 'medical', label: 'Medical' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    id: 'budget',
    title: 'What is your budget?',
    options: [
      { value: 'under-40k', label: 'Under ₹40,000' },
      { value: '40k-60k', label: '₹40,000 – ₹60,000' },
      { value: '60k-80k', label: '₹60,000 – ₹80,000' },
      { value: '80k-100k', label: '₹80,000 – ₹1,00,000' },
      { value: '100k-150k', label: '₹1,00,000 – ₹1,50,000' },
      { value: 'above-150k', label: 'Above ₹1,50,000' },
    ],
  },
  {
    id: 'osPreference',
    title: 'Operating System Preference?',
    options: [
      { value: 'windows', label: 'Windows' },
      { value: 'macos', label: 'macOS' },
      { value: 'no-preference', label: 'No preference' },
    ],
  },
  {
    id: 'gaming',
    title: 'Will you be gaming?',
    options: [
      { value: 'never', label: 'Never' },
      { value: 'casual', label: 'Casual gaming' },
      { value: 'frequent', label: 'Frequent gaming' },
      { value: 'priority', label: 'Gaming is a priority' },
    ],
  },
  {
    id: 'batteryImportance',
    title: 'How important is battery life?',
    options: [
      { value: 'not-important', label: 'Not important' },
      { value: 'somewhat-important', label: 'Somewhat important' },
      { value: 'very-important', label: 'Very important' },
      { value: 'critical', label: 'Critical' },
    ],
  },
  {
    id: 'portabilityImportance',
    title: 'How important is portability?',
    options: [
      { value: 'dont-care', label: 'Do not care' },
      { value: 'somewhat-important', label: 'Somewhat important' },
      { value: 'very-important', label: 'Very important' },
    ],
  },
  {
    id: 'programmingWorkload',
    title: 'Do you need programming-heavy workloads?',
    options: [
      { value: 'no', label: 'No' },
      { value: 'some', label: 'Some coding' },
      { value: 'frequent', label: 'Frequent coding' },
      { value: 'heavy', label: 'Heavy development work' },
    ],
  },
  {
    id: 'creativeWork',
    title: 'Do you do creative work?',
    options: [
      { value: 'no', label: 'No' },
      { value: 'photo-editing', label: 'Photo editing' },
      { value: 'video-editing', label: 'Video editing' },
      { value: '3d-cad', label: '3D / CAD' },
      { value: 'graphic-design', label: 'Graphic design' },
    ],
  },
  {
    id: 'screenSize',
    title: 'Preferred screen size?',
    options: [
      { value: '13-14', label: '13–14 inch' },
      { value: '15-16', label: '15–16 inch' },
      { value: 'no-preference', label: 'No preference' },
    ],
  },
  {
    id: 'refreshRate',
    title: 'Preferred refresh rate?',
    subtitle: 'Most students do not need anything above 120Hz. Do not overspend solely for higher refresh rates.',
    options: [
      { value: '60hz', label: '60Hz' },
      { value: '120hz', label: '120Hz+' },
      { value: 'no-preference', label: 'No preference' },
    ],
  },
  {
    id: 'laptopLifespan',
    title: 'How long do you want the laptop to last?',
    options: [
      { value: '3-years', label: '3 years' },
      { value: '4-years', label: '4 years' },
      { value: '5-plus-years', label: '5+ years' },
    ],
  },
  {
    id: 'priority',
    title: 'What is most important to you?',
    options: [
      { value: 'battery', label: 'Battery' },
      { value: 'performance', label: 'Performance' },
      { value: 'build-quality', label: 'Build quality' },
      { value: 'gaming', label: 'Gaming' },
      { value: 'portability', label: 'Portability' },
      { value: 'value', label: 'Value for money' },
    ],
  },
  {
    id: 'ownsDesktop',
    title: 'Do you already own a desktop PC?',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
  },
  {
    id: 'hostelStay',
    title: 'Will you stay in a hostel?',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
  },
  {
    id: 'weightPreference',
    title: 'How much are you willing to carry daily?',
    options: [
      { value: 'under-1.3kg', label: 'Under 1.3kg' },
      { value: 'under-1.7kg', label: 'Under 1.7kg' },
      { value: 'doesnt-matter', label: 'Weight does not matter' },
    ],
  },
]

interface QuizProps {
  onComplete: (answers: Partial<QuizAnswers>) => void
  onBack: () => void
}

export function Quiz({ onComplete, onBack }: QuizProps) {
  const { progress, setAnswer, nextQuestion, prevQuestion } = useQuizStore()
  const [direction, setDirection] = useState(0)

  const currentQuestion = questions[progress.currentQuestion]
  const totalQuestions = questions.length
  const progressValue = ((progress.currentQuestion + 1) / totalQuestions) * 100
  const selectedValue = progress.answers[currentQuestion?.id as keyof QuizAnswers] as string | undefined

  const handleSelect = (value: string) => {
    setAnswer(progress.currentQuestion, value)
    setDirection(1)
    if (progress.currentQuestion < totalQuestions - 1) {
      setTimeout(() => nextQuestion(), 300)
    } else {
      const allAnswers = {
        ...progress.answers,
        [currentQuestion.id]: value,
      } as Partial<QuizAnswers>
      setTimeout(() => onComplete(allAnswers), 300)
    }
  }

  const handleBack = () => {
    if (progress.currentQuestion > 0) {
      setDirection(-1)
      prevQuestion()
    } else {
      onBack()
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b">
        <div className="container-padding max-w-2xl mx-auto py-4">
          <div className="flex items-center justify-between mb-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <span className="text-sm text-muted-foreground font-medium">
              {progress.currentQuestion + 1} / {totalQuestions}
            </span>
          </div>
          <Progress value={progressValue} className="h-2" />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center py-12">
        <div className="container-padding max-w-2xl mx-auto w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={progress.currentQuestion}
              custom={direction}
              initial={{ opacity: 0, x: direction * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -50 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-display font-bold mb-3">
                  {currentQuestion.title}
                </h2>
                {currentQuestion.subtitle && (
                  <p className="text-sm text-muted-foreground bg-muted/50 px-4 py-3 rounded-xl border">
                    {currentQuestion.subtitle}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className={`
                      relative flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-200
                      ${
                        selectedValue === option.value
                          ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                          : 'border-border bg-card hover:border-primary/50 hover:bg-accent'
                      }
                    `}
                  >
                    <div
                      className={`
                        h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all
                        ${
                          selectedValue === option.value
                            ? 'border-primary bg-primary'
                            : 'border-muted-foreground'
                        }
                      `}
                    >
                      {selectedValue === option.value && (
                        <Check className="h-3 w-3 text-primary-foreground" />
                      )}
                    </div>
                    <span className="font-medium text-sm">{option.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}