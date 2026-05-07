import { useState } from 'react'
import type { Problem, Training, Method, Rule, ExerciseFilter, Exercise } from '../engine/types'
import { filterExercises } from '../engine/engine'
import ExplanationTree from './ExplanationTree'
import styles from './Results.module.css'

interface ResultsData {
  problemsDetected: Problem[]
  training: Training | null
  methods: Method[]
  planFormat: string
  appliedRules: Rule[]
  inputFacts?: Record<string, unknown>
}

interface Props {
  data: ResultsData
  onClose: () => void
  onNewDiagnosis: () => void
}

const Results = ({ data, onClose, onNewDiagnosis }: Props) => {
  const [showExercises, setShowExercises] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const [exerciseFilter, setExerciseFilter] = useState<ExerciseFilter>(() => {
    const cat = data.training?.category || ''
    let goal = 'team_building'
    if (cat.includes('лидерство')) goal = 'leadership'
    else if (cat.includes('agile')) goal = 'creativity'
    else if (cat.includes('продажи')) goal = 'sales'
    else if (cat.includes('коммуникации')) goal = 'communication'
    else if (cat.includes('конфликт')) goal = 'conflict'

    const type = (data.inputFacts?.type as string) || 'team'
    let level = 'mixed'
    if (type === 'managers') level = 'senior'
    else if (type === 'department') level = 'middle'
    else if (type === 'team') level = 'middle'

    const format = (data.inputFacts?.format as string) || 'offline'
    const dur = (data.training?.duration || 8) <= 4 ? 'short' : (data.training?.duration || 8) <= 12 ? 'medium' : 'long'

    return { goal, level, format, duration: dur, keywords: '' }
  })
  const [exercises, setExercises] = useState<Exercise[]>([])

  const handleExerciseFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target
    setExerciseFilter(prev => ({ ...prev, [name]: value }))
  }

  const loadExercises = () => {
    const res = filterExercises(exerciseFilter)
    setExercises(res)
    if (!showExercises) setShowExercises(true)
  }

  const handleExport = () => {
    window.print()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <h2>🎯 Результат диагностики</h2>
        <div className={styles.section}>
          <h3>📌 Выявленные проблемы</h3>
          {data.problemsDetected.map(p => (
            <div key={p.code}>• {p.description} (критичность: {p.criticality}/10)</div>
          ))}
        </div>
        {data.training && (
          <div className={styles.section}>
            <h3>✅ Рекомендованный тренинг</h3>
            <div className={styles.card}>
              <strong>{data.training.title}</strong>
              <p>Категория: {data.training.category} | ⏱ {data.training.duration}ч | 💰 {data.training.cost} тыс. руб.</p>
            </div>
          </div>
        )}
        {data.methods.length > 0 && (
          <div className={styles.section}>
            <h3>📚 Методики</h3>
            {data.methods.map(m => (
              <div key={m.name}>• {m.name} ({m.type}, ~{m.avgTime} мин)</div>
            ))}
          </div>
        )}
        <div className={styles.section}>
          <h3>📅 План</h3>
          <p>{data.planFormat}</p>
        </div>

        <div className={styles.actionButtons}>
          <button onClick={() => setShowExplanation(true)} className={styles.secondaryBtn}>
            ❓ Почему так?
          </button>
          <button onClick={handleExport} className={styles.secondaryBtn}>
            📄 Экспорт
          </button>
          <button onClick={onNewDiagnosis} className={styles.primaryBtn}>
            🔄 Новая диагностика
          </button>
        </div>

        <hr className={styles.divider} />

        <div className={styles.exerciseBlock}>
          <h3>🏆 Подобрать упражнения для тренинга</h3>
          <div className={styles.exerciseForm}>
            <div className={styles.formRow}>
              <label>Цель</label>
              <select name="goal" value={exerciseFilter.goal} onChange={handleExerciseFilterChange}>
                <option value="team_building">Сплочение команды</option>
                <option value="communication">Коммуникации</option>
                <option value="leadership">Лидерство</option>
                <option value="creativity">Креативность</option>
                <option value="conflict">Управление конфликтами</option>
                <option value="sales">Продажи</option>
              </select>
            </div>
            <div className={styles.formRow}>
              <label>Уровень группы</label>
              <select name="level" value={exerciseFilter.level} onChange={handleExerciseFilterChange}>
                <option value="junior">Новички</option>
                <option value="middle">Средний</option>
                <option value="senior">Топ-менеджмент</option>
                <option value="mixed">Смешанный</option>
              </select>
            </div>
            <div className={styles.formRow}>
              <label>Формат</label>
              <select name="format" value={exerciseFilter.format} onChange={handleExerciseFilterChange}>
                <option value="offline">Очный</option>
                <option value="online">Онлайн</option>
                <option value="hybrid">Гибрид</option>
              </select>
            </div>
            <div className={styles.formRow}>
              <label>Длительность</label>
              <select name="duration" value={exerciseFilter.duration} onChange={handleExerciseFilterChange}>
                <option value="short">Короткое (до 15 мин)</option>
                <option value="medium">Среднее (20‑45 мин)</option>
                <option value="long">Длительное (45+ мин)</option>
              </select>
            </div>
            <div className={styles.formRow}>
              <label>Ключевые слова</label>
              <input
                type="text"
                name="keywords"
                value={exerciseFilter.keywords || ''}
                onChange={handleExerciseFilterChange}
                placeholder="Например: энергия, доверие, анализ"
              />
            </div>
            <button onClick={loadExercises} className={styles.submit}>🔍 Подобрать упражнения</button>
          </div>

          {showExercises && (
            <div className={styles.exerciseCards}>
              {exercises.length === 0 ? (
                <p className={styles.emptyState}>Упражнения не найдены, попробуйте изменить критерии.</p>
              ) : (
                exercises.map(ex => (
                  <div key={ex.id} className={styles.exerciseCard}>
                    <div className={styles.exerciseName}>📌 {ex.name}</div>
                    <div className={styles.exerciseDesc}>{ex.desc}</div>
                    <div className={styles.exerciseMeta}>
                      <span>⏱ {ex.duration === 'short' ? 'до 15 мин' : ex.duration === 'medium' ? '20-45 мин' : '45+ мин'}</span>
                      <span>🎯 {ex.goals.map(g => g.replace('_', ' ')).join(', ')}</span>
                      {ex.softMode && <span className={styles.softBadge}>🔄 гибкий подбор</span>}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        {showExplanation && (
          <ExplanationTree rules={data.appliedRules} facts={data.inputFacts} onClose={() => setShowExplanation(false)} />
        )}
      </div>
    </div>
  )
}

export default Results