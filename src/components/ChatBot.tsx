import { useState, useRef, useEffect } from 'react'
import { forwardChain, getRecommendations } from '../engine/engine'
import type { Facts, Rule, Recommendations } from '../engine/types'
import styles from './ChatBot.module.css'

interface Message {
  text: string
  isBot: boolean
  buttons?: { text: string; value: string }[]
}

interface Question {
  field: keyof Facts | 'prevTraining'
  text: string
  buttons?: { text: string; value: string }[]
  multi?: boolean
  input?: boolean
  type?: string
}

interface ChatBotResult extends Recommendations {
  appliedRules: Rule[]
  inputFacts: Facts
}

const questions: Question[] = [
  {
    field: 'type',
    text: 'Кто будет участвовать в тренинге?',
    buttons: [
      { text: '👥 Команда', value: 'team' },
      { text: '👔 Руководители', value: 'managers' },
      { text: '🏢 Отдел', value: 'department' },
      { text: '🏭 Компания', value: 'company' },
    ],
  },
  {
    field: 'industry',
    text: 'Ваша отрасль?',
    buttons: [
      { text: 'IT', value: 'IT' },
      { text: 'Производство', value: 'production' },
      { text: 'Услуги', value: 'services' },
      { text: 'Ритейл', value: 'retail' },
    ],
  },
  {
    field: 'stage',
    text: 'Стадия развития компании?',
    buttons: [
      { text: 'Стартап', value: 'startup' },
      { text: 'Рост', value: 'growth' },
      { text: 'Зрелость', value: 'maturity' },
      { text: 'Кризис', value: 'crisis' },
    ],
  },
  { field: 'size', text: 'Размер компании (сотрудников)?', input: true },
  {
    field: 'problems',
    text: 'Выберите основные проблемы (можно несколько)',
    multi: true,
    buttons: [
      { text: 'Низкая мотивация', value: 'P001' },
      { text: 'Конфликты', value: 'P002' },
      { text: 'Низкая вовлечённость', value: 'P003' },
      { text: 'Проблемы с продажами', value: 'P004' },
      { text: 'Высокая текучка', value: 'P005' },
      { text: 'Низкая скорость разработки', value: 'P006' },
      { text: 'Плохая коммуникация', value: 'P007' },
      { text: 'Нехватка лидерства', value: 'P008' },
    ],
  },
  {
    field: 'budget',
    text: 'Бюджет на тренинг (тыс. руб)?',
    input: true,
    type: 'number',
  },
  {
    field: 'time',
    text: 'Сколько часов готовы выделить?',
    input: true,
    type: 'number',
  },
  {
    field: 'format',
    text: 'Предпочтительный формат?',
    buttons: [
      { text: 'Офлайн', value: 'offline' },
      { text: 'Онлайн', value: 'online' },
      { text: 'Гибрид', value: 'hybrid' },
    ],
  },
  {
    field: 'prevTraining',
    text: 'Был ли ранее опыт тренингов?',
    buttons: [
      { text: 'Да', value: 'yes' },
      { text: 'Нет', value: 'no' },
    ],
  },
]

interface Props {
  onResults: (data: ChatBotResult) => void
}

const ChatBot = ({ onResults }: Props) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: '👋 Здравствуйте! Давайте подберём идеальный тренинг.',
      isBot: true,
      buttons: questions[0].buttons,
    },
  ])
  const [facts, setFacts] = useState<Facts>({})
  const [step, setStep] = useState(0)
  const [input, setInput] = useState('')
  const [lastResult, setLastResult] = useState<ChatBotResult | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addMessage = (
    text: string,
    isBot: boolean = false,
    buttons?: { text: string; value: string }[]
  ) => {
    setMessages(prev => [...prev, { text, isBot, buttons }])
  }

  const tryPartialInference = (f: Facts) => {
    const { facts: derivedFacts } = forwardChain(f)
    const recCategory = derivedFacts.find(f => f.key === 'recommendedCategory')
    if (recCategory && recCategory.cf > 0) {
      addMessage(
        `🔎 Промежуточный вывод: наиболее вероятная категория — "${recCategory.value}" (уверенность ${recCategory.cf.toFixed(2)})`,
        true
      )
    }
  }

  const runAnalysis = (f: Facts) => {
    addMessage('🔍 Анализирую данные...', true)
    setTimeout(() => {
      const { facts: derivedFacts, appliedRules } = forwardChain(f)
      const recommendations = getRecommendations(derivedFacts)
      const result: ChatBotResult = { ...recommendations, appliedRules, inputFacts: f }
      setLastResult(result)
      onResults(result)

      let resultText = '🎯 Результат:\n'
      if (result.training) {
        resultText += `✅ Тренинг: ${result.training.title} (${result.training.duration}ч, ${result.training.cost} тыс. руб.)\n`
      }
      resultText += `📅 План: ${result.planFormat}`
      addMessage(resultText, true, [
        { text: '❓ Почему так?', value: 'explain' },
        { text: '💾 Сохранить', value: 'saveSession' },
        { text: '📄 Экспорт', value: 'export' },
        { text: '🔄 Новая диагностика', value: 'restart' },
      ])
    }, 600)
  }

  const nextStep = (currentFacts: Facts) => {
    const nextStepIdx = step + 1
    if (nextStepIdx >= questions.length) {
      runAnalysis(currentFacts)
      return
    }
    tryPartialInference(currentFacts)
    setStep(nextStepIdx)
    const nextQ = questions[nextStepIdx]
    addMessage(nextQ.text, true, nextQ.buttons)
  }

  const handleSpecialAction = (value: string) => {
    if (value === 'explain') {
      const rulesList = lastResult?.appliedRules?.map((r: Rule) => r.description).join('\n') || 'Нет данных'
      addMessage(`📖 Цепочка правил:\n${rulesList}`, true)
    } else if (value === 'saveSession') {
      addMessage('💾 Сессия сохранена в истории.', true)
    } else if (value === 'export') {
      addMessage('📄 Открыто окно печати для экспорта.', true)
      window.print()
    } else if (value === 'restart') {
      setStep(0)
      setFacts({})
      setLastResult(null)
      setMessages([
        {
          text: '👋 Здравствуйте! Давайте подберём идеальный тренинг.',
          isBot: true,
          buttons: questions[0].buttons,
        },
      ])
    }
  }

  const handleButton = (value: string) => {
    // Обработка кнопок завершения
    const specialActions = ['explain', 'saveSession', 'export', 'restart']
    if (specialActions.includes(value)) {
      handleSpecialAction(value)
      return
    }

    if (step >= questions.length) return
    const q = questions[step]
    const newFacts: Facts = { ...facts }

    if (q.field === 'prevTraining') {
      newFacts.prevTraining = value === 'yes'
    } else if (q.field === 'problems') {
      const current: string[] = (newFacts.problems as string[]) || []
      if (current.includes(value)) return
      newFacts.problems = [...current, value]
      setFacts(newFacts)
      addMessage(`Выбрано проблем: ${newFacts.problems.length}`, false)
      return
    } else {
      ;(newFacts as Record<string, unknown>)[q.field] = value
    }

    addMessage(value, false)
    setFacts(newFacts)
    nextStep(newFacts)
  }

  const handleInputSubmit = () => {
    if (!input.trim()) return
    const q = questions[step]
    let val: unknown = input.trim()
    if (q.type === 'number') val = Number(val)
    const newFacts: Facts = { ...facts, [q.field]: val }
    addMessage(input, false)
    setInput('')
    setFacts(newFacts)
    nextStep(newFacts)
  }

  return (
    <div className={styles.chatContainer}>
      <div className={styles.messages}>
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`${styles.message} ${msg.isBot ? styles.bot : styles.user}`}
          >
            <div className={styles.bubble}>{msg.text}</div>
            {msg.buttons && (
              <div className={styles.buttons}>
                {msg.buttons.map((btn, j) => (
                  <button key={j} onClick={() => handleButton(btn.value)}>
                    {btn.text}
                  </button>
                ))}
                {questions[step]?.field === 'problems' &&
                  ((facts.problems as string[])?.length ?? 0) > 0 && (
                    <button
                      onClick={() => nextStep(facts)}
                      style={{ background: 'var(--primary)', color: 'white' }}
                    >
                      Далее
                    </button>
                  )}
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      {questions[step]?.input && (
        <div className={styles.inputArea}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Введите значение..."
            onKeyDown={e => e.key === 'Enter' && handleInputSubmit()}
          />
          <button onClick={handleInputSubmit}>➤</button>
        </div>
      )}
      <div className={styles.actions}>
        <button
          onClick={() => {
            setStep(0)
            setFacts({})
            setLastResult(null)
            setMessages([
              {
                text: '👋 Здравствуйте! Давайте подберём идеальный тренинг.',
                isBot: true,
                buttons: questions[0].buttons,
              },
            ])
          }}
        >
          🔄 Новая диагностика
        </button>
      </div>
    </div>
  )
}

export default ChatBot