import { useState, type ChangeEvent } from 'react'
import { forwardChain, getRecommendations } from '../engine/engine'
import type { Facts, Recommendations, Rule } from '../engine/types'
import styles from './DiagnosticForm.module.css'

const problemOptions = [
  { code: 'P001', label: 'Низкая мотивация' },
  { code: 'P002', label: 'Внутренние конфликты' },
  { code: 'P003', label: 'Низкая вовлечённость' },
  { code: 'P004', label: 'Проблемы с продажами' },
  { code: 'P005', label: 'Высокая текучка' },
  { code: 'P006', label: 'Низкая скорость разработки' },
  { code: 'P007', label: 'Плохая коммуникация' },
  { code: 'P008', label: 'Нехватка лидерства' },
]

interface FormState {
  type: string
  industry: string
  stage: string
  size: number
  problems: string[]
  budget: number
  time: number
  format: string
  prevTraining: boolean
}

interface Props {
  onResults: (data: Recommendations & { appliedRules: Rule[] }) => void
}

const DiagnosticForm = ({ onResults }: Props) => {
  const [form, setForm] = useState<FormState>({
    type: 'team',
    industry: 'IT',
    stage: 'growth',
    size: 50,
    problems: [],
    budget: 50,
    time: 8,
    format: 'offline',
    prevTraining: false,
  })

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement
    const { name, value, type, checked } = target
    const nextValue =
      type === 'checkbox'
        ? checked
        : name === 'size' || name === 'budget' || name === 'time'
        ? Number(value)
        : value

    setForm(prev => ({
      ...prev,
      [name]: nextValue,
    }))
  }

  const handleProblemSelect = (code: string) => {
    setForm(prev => ({
      ...prev,
      problems: prev.problems.includes(code)
        ? prev.problems.filter(p => p !== code)
        : [...prev.problems, code],
    }))
  }

  const handleSubmit = () => {
    const inputFacts: Facts = {
      type: form.type,
      industry: form.industry,
      stage: form.stage,
      size: form.size,
      problems: form.problems,
      budget: form.budget,
      time: form.time,
      format: form.format,
      prevTraining: form.prevTraining,
    }
    const { facts, appliedRules } = forwardChain(inputFacts)
    const recommendations = getRecommendations(facts)
    onResults({ ...recommendations, appliedRules })
  }

  return (
    <div className={styles.formContainer}>
      <div className={styles.row}>
        <label>Тип клиента</label>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="team">Команда</option>
          <option value="managers">Руководители</option>
          <option value="department">Отдел</option>
          <option value="company">Компания</option>
        </select>
        <label>Отрасль</label>
        <select name="industry" value={form.industry} onChange={handleChange}>
          <option value="IT">IT</option>
          <option value="production">Производство</option>
          <option value="services">Услуги</option>
          <option value="retail">Ритейл</option>
        </select>
      </div>
      <div className={styles.row}>
        <label>Стадия развития</label>
        <select name="stage" value={form.stage} onChange={handleChange}>
          <option value="startup">Стартап</option>
          <option value="growth">Рост</option>
          <option value="maturity">Зрелость</option>
          <option value="crisis">Кризис</option>
        </select>
        <label>Число сотрудников</label>
        <input name="size" type="number" value={form.size} onChange={handleChange} />
      </div>
      <label>Проблемы</label>
      <div className={styles.problemGrid}>
        {problemOptions.map(p => (
          <label key={p.code} className={styles.checkbox}>
            <input
              type="checkbox"
              checked={form.problems.includes(p.code)}
              onChange={() => handleProblemSelect(p.code)}
            />
            {p.label}
          </label>
        ))}
      </div>
      <div className={styles.row}>
        <label>Бюджет (тыс. руб)</label>
        <input
          name="budget"
          type="number"
          value={form.budget}
          onChange={handleChange}
        />
        <label>Время (часов)</label>
        <input name="time" type="number" value={form.time} onChange={handleChange} />
      </div>
      <div className={styles.row}>
        <label>Формат</label>
        <select name="format" value={form.format} onChange={handleChange}>
          <option value="offline">Офлайн</option>
          <option value="online">Онлайн</option>
          <option value="hybrid">Гибрид</option>
        </select>
        <label>
          <input
            type="checkbox"
            name="prevTraining"
            checked={form.prevTraining}
            onChange={handleChange}
          />{' '}
          Опыт тренингов
        </label>
      </div>
      <button className={styles.submit} onClick={handleSubmit}>
        🔍 Запустить анализ
      </button>
    </div>
  )
}

export default DiagnosticForm