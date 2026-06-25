'use client'

import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HeroSection } from '@/components/hero-section'
import { HowItWorks } from '@/components/how-it-works'
import { WhyTrustUs } from '@/components/why-trust-us'
import { CommonMistakes } from '@/components/common-mistakes'
import { FAQ } from '@/components/faq'
import { StudentAdvice } from '@/components/student-advice'
import { Quiz } from '@/components/quiz'
import { Results } from '@/components/results'
import { ThemeToggle } from '@/components/theme-toggle'
import { useQuizStore } from '@/store/quiz'
import type { QuizAnswers } from '@/types'

type View = 'landing' | 'quiz' | 'results'

export default function Home() {
  const [view, setView] = useState<View>('landing')
  const [quizAnswers, setQuizAnswers] = useState<Partial<QuizAnswers> | null>(null)
  const { resetQuiz } = useQuizStore()

  const handleStartQuiz = useCallback(() => {
    setView('quiz')
  }, [])

  const handleQuizComplete = useCallback((answers: Partial<QuizAnswers>) => {
    setQuizAnswers(answers)
    setView('results')
  }, [])

  const handleRestart = useCallback(() => {
    resetQuiz()
    setQuizAnswers(null)
    setView('landing')
  }, [resetQuiz])

  return (
    <>
      {view === 'landing' && (
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle />
        </div>
      )}

      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HeroSection onStartQuiz={handleStartQuiz} />
            <HowItWorks />
            <WhyTrustUs />
            <CommonMistakes />
            <StudentAdvice />
            <FAQ />
            <Footer />
          </motion.div>
        )}

        {view === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <div className="fixed top-4 right-4 z-50">
              <ThemeToggle />
            </div>
            <Quiz onComplete={handleQuizComplete} onBack={() => setView('landing')} />
          </motion.div>
        )}

        {view === 'results' && quizAnswers && (
          <motion.div
            key="results"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Results answers={quizAnswers} onRestart={handleRestart} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container-padding max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            College Laptop Finder — Helping students make smarter laptop choices.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  )
}