import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

export function mapCourseToLabel(course: string): string {
  const labels: Record<string, string> = {
    'computer-science': 'Computer Science / IT',
    engineering: 'Engineering',
    business: 'Business / Commerce',
    design: 'Design / Architecture',
    arts: 'Arts / Humanities',
    medical: 'Medical',
    other: 'Other',
  }
  return labels[course] || course
}

export function getBudgetRange(budget: string): [number, number] {
  const ranges: Record<string, [number, number]> = {
    'under-40k': [0, 40000],
    '40k-60k': [40000, 60000],
    '60k-80k': [60000, 80000],
    '80k-100k': [80000, 100000],
    '100k-150k': [100000, 150000],
    'above-150k': [150000, Infinity],
  }
  return ranges[budget] || [0, Infinity]
}