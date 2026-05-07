import type { Rule, Fact, Exercise, ExerciseFilter } from './types'
import type { Facts, Recommendations } from './types'
import { rules, trainings, methods, problems, exercisesDB } from './knowledge'

export const forwardChain = (
  initialFacts: Facts
): { facts: Fact[]; appliedRules: Rule[] } => {
  const workingMemory: Fact[] = Object.entries(initialFacts).map(([key, value]) => ({
    key,
    value,
    cf: 1.0,
  }))
  const appliedRules: Rule[] = []

  let previousLength = -1
  while (appliedRules.length > previousLength) {
    previousLength = appliedRules.length

    const candidateRules = rules
      .filter(r => !appliedRules.includes(r))
      .filter(r => {
        const factsObj: Facts = {}
        workingMemory.forEach(f => {
          factsObj[f.key] = f.value
        })
        return r.condition(factsObj)
      })

    if (candidateRules.length === 0) break

    const bestRule = candidateRules.reduce((prev, curr) =>
      curr.cf > prev.cf ? curr : prev
    )
    appliedRules.push(bestRule)

    Object.entries(bestRule.conclusion).forEach(([key, value]) => {
      const existing = workingMemory.find(f => f.key === key)
      const ruleCF = bestRule.cf

      if (existing) {
        existing.cf = existing.cf + ruleCF * (1 - existing.cf)
        if (Array.isArray(existing.value) && Array.isArray(value)) {
          existing.value = [...new Set([...existing.value, ...value])]
        } else {
          existing.value = value
        }
      } else {
        workingMemory.push({ key, value, cf: ruleCF })
      }
    })
  }

  return { facts: workingMemory, appliedRules }
}

export const getRecommendations = (
  facts: Fact[]
): Omit<Recommendations, 'appliedRules'> => {
  const factsObj = Object.fromEntries(facts.map(f => [f.key, f.value])) as Facts
  const problemsDetected = problems.filter(p =>
    (factsObj.problems as string[])?.includes(p.code)
  )
  const trainingTitle = factsObj.trainingTitle as string | undefined
  const training = trainingTitle
    ? trainings.find(t => t.title === trainingTitle) ?? null
    : null
  const methodNames: string[] = (factsObj.methods as string[]) || []
  const methodList = methods.filter(m => methodNames.includes(m.name))
  const planFormat = (factsObj.planFormat as string) || 'стандартный план'

  return {
    problemsDetected,
    training,
    methods: methodList,
    planFormat,
  }
}

export const filterExercises = (filter: ExerciseFilter): Exercise[] => {
  const { goal, level, format, duration, keywords } = filter
  const targetGoals = [goal]
  if (goal === 'creativity') targetGoals.push('problem_solving')

  let filtered = exercisesDB.filter(ex => {
    const goalMatch = ex.goals.some(g => targetGoals.includes(g))
    if (!goalMatch) return false

    const levelMatch =
      ex.levels.includes(level) ||
      ex.levels.includes('mixed') ||
      (level === 'mixed' && ex.levels.some(l => ['junior', 'middle', 'senior'].includes(l)))
    if (!levelMatch) return false

    const formatMatch = ex.formats.includes(format)
    if (!formatMatch) return false

    const durationMatch = ex.duration === duration
    if (!durationMatch) return false

    return true
  })

  const keywordList = keywords
    ?.toLowerCase()
    .split(/[ ,;]+/)
    .filter(k => k.length > 2)

  if (keywordList && keywordList.length > 0) {
    filtered = filtered
      .map(ex => {
        let score = 0
        const exKeywords = ex.keywords.map(k => k.toLowerCase())
        for (const kw of keywordList) {
          if (exKeywords.some(ek => ek.includes(kw) || kw.includes(ek))) score++
          if (ex.name.toLowerCase().includes(kw)) score++
          if (ex.desc.toLowerCase().includes(kw)) score++
        }
        return { ...ex, relevanceScore: score }
      })
      .sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0))
  } else {
    filtered = filtered.sort((a, b) => a.name.localeCompare(b.name))
  }

  if (filtered.length === 0) {
    const soft = exercisesDB.filter(ex => {
      const goalMatch = ex.goals.some(g => targetGoals.includes(g))
      if (!goalMatch) return false
      const levelMatch =
        ex.levels.includes(level) ||
        ex.levels.includes('mixed') ||
        (level === 'mixed' && ex.levels.some(l => ['junior', 'middle', 'senior'].includes(l)))
      if (!levelMatch) return false
      return ex.formats.includes(format)
    })
    if (soft.length > 0) {
      filtered = soft.map(ex => ({ ...ex, softMode: true }))
    } else {
      filtered = exercisesDB
        .filter(ex => {
          const goalMatch = ex.goals.some(g => targetGoals.includes(g))
          return goalMatch && ex.formats.includes(format)
        })
        .map(ex => ({ ...ex, softMode: true }))
    }
  }

  return filtered.slice(0, 6)
}