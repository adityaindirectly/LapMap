import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { QuizAnswers, QuizProgress } from '@/types'

interface QuizStore {
  progress: QuizProgress
  setAnswer: (question: number, answer: string) => void
  nextQuestion: () => void
  prevQuestion: () => void
  goToQuestion: (question: number) => void
  resetQuiz: () => void
  getAnswers: () => Partial<QuizAnswers>
}

const initialState: QuizProgress = {
  currentQuestion: 0,
  answers: {},
  isComplete: false,
}

export const useQuizStore = create<QuizStore>()(
  persist(
    (set, get) => ({
      progress: initialState,
      setAnswer: (question: number, answer: string) => {
        set((state) => ({
          progress: {
            ...state.progress,
            answers: {
              ...state.progress.answers,
              [getQuestionKey(question)]: answer,
            },
          },
        }))
      },
      nextQuestion: () => {
        set((state) => ({
          progress: {
            ...state.progress,
            currentQuestion: Math.min(state.progress.currentQuestion + 1, 15),
            isComplete: state.progress.currentQuestion >= 14,
          },
        }))
      },
      prevQuestion: () => {
        set((state) => ({
          progress: {
            ...state.progress,
            currentQuestion: Math.max(state.progress.currentQuestion - 1, 0),
            isComplete: false,
          },
        }))
      },
      goToQuestion: (question: number) => {
        set((state) => ({
          progress: {
            ...state.progress,
            currentQuestion: question,
          },
        }))
      },
      resetQuiz: () => {
        set({ progress: initialState })
      },
      getAnswers: () => {
        return get().progress.answers
      },
    }),
    {
      name: 'laptop-quiz-progress',
    }
  )
)

function getQuestionKey(question: number): keyof QuizAnswers {
  const keys: (keyof QuizAnswers)[] = [
    'course',
    'budget',
    'osPreference',
    'gaming',
    'batteryImportance',
    'portabilityImportance',
    'programmingWorkload',
    'creativeWork',
    'screenSize',
    'refreshRate',
    'laptopLifespan',
    'priority',
    'ownsDesktop',
    'hostelStay',
    'weightPreference',
  ]
  return keys[question]
}