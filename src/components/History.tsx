import { useState, useCallback } from 'react'
import type { Problem, Training, Method, Rule } from '../engine/types'
import styles from './History.module.css'

interface Session {
  date: string
  problemsDetected: Problem[]
  training: Training | null
  methods: Method[]
  planFormat: string
  appliedRules: Rule[]
  id?: string
}

interface Props {
  onClose: () => void
  onSelect: (s: Session) => void
}

const readSessions = (): Session[] => {
  try {
    const saved = localStorage.getItem('esbt_sessions')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const History = ({ onClose, onSelect }: Props) => {
  const [sessions, setSessions] = useState<Session[]>(readSessions)

  const deleteSession = useCallback((id?: string) => {
    const updated = sessions.filter(s => s.id !== id)
    setSessions(updated)
    localStorage.setItem('esbt_sessions', JSON.stringify(updated))
  }, [sessions])

  const clearAll = () => {
    setSessions([])
    localStorage.removeItem('esbt_sessions')
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>📅 История сессий</h2>
          {sessions.length > 0 && (
            <button onClick={clearAll} className={styles.clearBtn}>Очистить всё</button>
          )}
        </div>
        {sessions.length === 0 ? (
          <p>Нет сохранённых сессий</p>
        ) : (
          sessions.map((s, i) => (
            <div key={s.id || i} className={styles.item}>
              <div className={styles.itemContent} onClick={() => onSelect(s)}>
                <strong>{s.training?.title || 'Без названия'}</strong>
                <span className={styles.date}>{new Date(s.date).toLocaleString()}</span>
              </div>
              <button className={styles.deleteBtn} onClick={() => deleteSession(s.id)}>🗑</button>
            </div>
          ))
        )}
        <button onClick={onClose} className={styles.closeBtn}>Закрыть</button>
      </div>
    </div>
  )
}

export default History