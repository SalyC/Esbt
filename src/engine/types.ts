export interface ClientFrame {
  type: 'team' | 'managers' | 'department' | 'company'
  industry: 'IT' | 'production' | 'services' | 'retail' | 'finance' | 'medicine' | 'other'
  size: number
  stage: 'startup' | 'growth' | 'maturity' | 'crisis'
  problems: string[]
  budget: number
  time: number
  prevTraining: boolean
  format: 'offline' | 'online' | 'hybrid'
}

export interface Problem {
  code: string
  description: string
  symptoms: string[]
  recommendedCategories: string[]
  criticality: number
}

export interface Training {
  title: string
  category: string
  duration: number
  cost: number
  targetAudience: string
  format: string[]
  competencies: string[]
  requirements: string
}

export interface Method {
  name: string
  type: string
  usedInTrainings: string[]
  effectiveForProblems: string[]
  avgTime: number
}

export interface Exercise {
  id: number
  name: string
  desc: string
  goals: string[]
  levels: string[]
  formats: string[]
  duration: string
  keywords: string[]
  relevanceScore?: number
  softMode?: boolean
}

export interface ExerciseFilter {
  goal: string
  level: string
  format: string
  duration: string
  keywords?: string
}

export interface Rule {
  id: string
  condition: (facts: Record<string, unknown>) => boolean
  conclusion: Record<string, unknown>
  cf: number
  description?: string
}

export interface Fact {
  key: string
  value: unknown
  cf: number
}

export interface Facts {
  type?: string
  industry?: string
  stage?: string
  size?: number
  problems?: string[]
  budget?: number
  time?: number
  format?: string
  prevTraining?: boolean
  recommendedCategory?: string
  trainingTitle?: string
  methods?: string[]
  planFormat?: string
  [key: string]: unknown
}

export interface Recommendations {
  problemsDetected: Problem[]
  training: Training | null
  methods: Method[]
  planFormat: string
}