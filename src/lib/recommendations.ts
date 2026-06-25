import type { QuizAnswers, Laptop, ScoredLaptop } from '@/types'
import { laptops } from '@/data/laptops'
import { getBudgetRange } from '@/lib/utils'

export function getRecommendations(answers: Partial<QuizAnswers>): ScoredLaptop[] {
  const scored = laptops.map((laptop) => ({
    laptop,
    score: scoreLaptop(laptop, answers),
  }))

  scored.sort((a, b) => b.score - a.score)

  const maxScore = scored[0]?.score || 1

  return scored.slice(0, 5).map(({ laptop, score }) => ({
    ...laptop,
    matchScore: Math.round(score * 100) / 100,
    matchPercentage: Math.round((score / maxScore) * 100),
  }))
}

function scoreLaptop(laptop: Laptop, answers: Partial<QuizAnswers>): number {
  let score = 100

  // Budget scoring
  score += scoreBudget(laptop.price, answers.budget)

  // OS preference
  score += scoreOS(laptop.os, answers.osPreference)

  // Course/major match
  score += scoreMajor(laptop.recommendedMajors, answers.course)

  // Gaming
  score += scoreGaming(laptop.gamingScore, answers.gaming)

  // Battery
  score += scoreBattery(laptop.batteryScore, answers.batteryImportance)

  // Portability
  score += scorePortability(laptop.weight, laptop.portabilityScore, answers.portabilityImportance, answers.weightPreference)

  // Programming
  score += scoreProgramming(laptop.performanceScore, answers.programmingWorkload)

  // Creative work
  score += scoreCreative(laptop, answers.creativeWork)

  // Priority multiplier
  score *= getPriorityMultiplier(laptop, answers.priority)

  // Lifespan
  score += scoreLifespan(laptop, answers.laptopLifespan)

  // Hostel stay
  score += scoreHostel(laptop, answers.hostelStay)

  // Refresh rate advice penalty
  score += scoreRefreshRate(laptop.refreshRate, answers.refreshRate)

  return score
}

function scoreBudget(price: number, budget?: string): number {
  if (!budget) return 0
  const [min, max] = getBudgetRange(budget)

  if (price >= min && price <= max) return 40
  if (price < min * 0.8) return -30
  if (price > max * 1.3) return -50
  if (price > max * 1.1) return -20
  if (price < min) return -10
  return 0
}

function scoreOS(laptopOS: 'windows' | 'macos', osPreference?: string): number {
  if (!osPreference || osPreference === 'no-preference') return 10
  if (laptopOS === osPreference) return 30
  return -20
}

function scoreMajor(recommendedMajors: string[], course?: string): number {
  if (!course) return 0
  if (recommendedMajors.includes(course)) return 30
  if (course === 'other') return 10
  return 0
}

function scoreGaming(gamingScore: number, gaming?: string): number {
  if (!gaming || gaming === 'never') return gamingScore < 3 ? 20 : -10
  if (gaming === 'casual') {
    if (gamingScore >= 3 && gamingScore <= 6) return 20
    if (gamingScore > 6) return -5
    return 5
  }
  if (gaming === 'frequent') {
    if (gamingScore >= 6) return 25
    return -15
  }
  if (gaming === 'priority') {
    if (gamingScore >= 8) return 30
    return -25
  }
  return 0
}

function scoreBattery(batteryScore: number, batteryImportance?: string): number {
  if (!batteryImportance || batteryImportance === 'not-important') return 0
  if (batteryImportance === 'somewhat-important') {
    if (batteryScore >= 7) return 15
    return 0
  }
  if (batteryImportance === 'very-important') {
    if (batteryScore >= 8) return 25
    if (batteryScore >= 6) return 5
    return -15
  }
  if (batteryImportance === 'critical') {
    if (batteryScore >= 9) return 35
    if (batteryScore >= 7) return 10
    return -25
  }
  return 0
}

function scorePortability(
  weight: number,
  portabilityScore: number,
  portabilityImportance?: string,
  weightPreference?: string
): number {
  let score = 0

  if (portabilityImportance === 'very-important') {
    score += portabilityScore >= 8 ? 20 : -10
  } else if (portabilityImportance === 'somewhat-important') {
    score += portabilityScore >= 7 ? 10 : 0
  }

  if (weightPreference === 'under-1.3kg' && weight <= 1.3) score += 20
  else if (weightPreference === 'under-1.3kg') score -= 20
  else if (weightPreference === 'under-1.7kg' && weight <= 1.7) score += 10
  else if (weightPreference === 'under-1.7kg') score -= 10

  return score
}

function scoreProgramming(performanceScore: number, programming?: string): number {
  if (!programming || programming === 'no') return 0
  if (programming === 'some') {
    if (performanceScore >= 7) return 10
    return 0
  }
  if (programming === 'frequent') {
    if (performanceScore >= 8) return 20
    if (performanceScore >= 6) return 5
    return -10
  }
  if (programming === 'heavy') {
    if (performanceScore >= 9) return 30
    if (performanceScore >= 7) return 10
    return -20
  }
  return 0
}

function scoreCreative(laptop: Laptop, creative?: string): number {
  if (!creative || creative === 'no') return 0

  const needsGPU = ['video-editing', '3d-cad'].includes(creative)
  const needsColor = ['photo-editing', 'graphic-design', 'video-editing'].includes(creative)

  let score = 0

  if (needsGPU) {
    if (laptop.gamingScore >= 6) score += 20
    else if (laptop.performanceScore >= 8) score += 10
    else score -= 15
  }

  if (needsColor) {
    if (laptop.display.includes('OLED') || laptop.display.includes('Retina')) score += 10
  }

  if (creative === 'graphic-design' || creative === 'photo-editing') {
    if (laptop.portabilityScore >= 7) score += 5
  }

  return score
}

function getPriorityMultiplier(laptop: Laptop, priority?: string): number {
  if (!priority) return 1

  const multipliers: Record<string, number> = {
    battery: laptop.batteryScore >= 8 ? 1.3 : laptop.batteryScore >= 6 ? 1.1 : 0.8,
    performance: laptop.performanceScore >= 9 ? 1.3 : laptop.performanceScore >= 7 ? 1.1 : 0.8,
    'build-quality': laptop.weight >= 1.5 ? 1.2 : 0.9,
    gaming: laptop.gamingScore >= 8 ? 1.3 : laptop.gamingScore >= 5 ? 1.1 : 0.8,
    portability: laptop.portabilityScore >= 8 ? 1.3 : laptop.portabilityScore >= 6 ? 1.1 : 0.8,
    value: laptop.price <= 80000 ? 1.2 : laptop.price <= 120000 ? 1.1 : 0.9,
  }

  return multipliers[priority] || 1
}

function scoreLifespan(laptop: Laptop, lifespan?: string): number {
  if (!lifespan) return 0
  if (lifespan === '5-plus-years') {
    if (laptop.batteryScore >= 8 && laptop.performanceScore >= 8) return 20
    if (laptop.batteryScore >= 7) return 10
    return -10
  }
  if (lifespan === '4-years') {
    if (laptop.batteryScore >= 7 && laptop.performanceScore >= 7) return 10
    return 0
  }
  return 0
}

function scoreHostel(laptop: Laptop, hostelStay?: string): number {
  if (!hostelStay || hostelStay === 'no') return 0
  if (hostelStay === 'yes') {
    if (laptop.weight <= 1.7 && laptop.batteryScore >= 7) return 15
    if (laptop.weight <= 2.0) return 5
    return -10
  }
  return 0
}

function scoreRefreshRate(refreshRate: number, preferred?: string): number {
  if (!preferred || preferred === 'no-preference') return 0
  if (preferred === '60hz') {
    if (refreshRate <= 60) return 10
    return -5
  }
  if (preferred === '120hz') {
    if (refreshRate >= 120) return 10
    return -5
  }
  return 0
}