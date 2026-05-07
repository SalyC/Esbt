import { useState, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import ChatBot from './components/ChatBot'
import DiagnosticForm from './components/DiagnosticForm'
import Results from './components/Results'
import History from './components/History'
import HelpModal from './components/HelpModal'
import HomeScreen from './components/HomeScreen'
import useWindowSize from './hooks/useWindowSize'
import type { Recommendations, Rule } from './engine/types'
import styles from './App.module.css'

type SessionResult = Recommendations & {
  appliedRules: Rule[]
  inputFacts?: Record<string, unknown>
}

type Screen = 'home' | 'chat' | 'form'

const App = () => {
  const [screen, setScreen] = useState<Screen>('home')
  const [results, setResults] = useState<SessionResult | null>(null)
  const [showHistory, setShowHistory] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const { width } = useWindowSize()
  const isMobile = width < 768

  const handleNewDiagnosis = useCallback((data: SessionResult) => {
    setResults(data)
    try {
      const saved = localStorage.getItem('esbt_sessions')
      const sessions = saved ? JSON.parse(saved) : []
      const session = {
        ...data,
        date: new Date().toISOString(),
        id: Date.now().toString(),
      }
      localStorage.setItem('esbt_sessions', JSON.stringify([session, ...sessions].slice(0, 20)))
    } catch (e) {
      console.warn('Не удалось сохранить сессию', e)
    }
  }, [])

  const handleGoHome = () => {
    setResults(null)
    setScreen('home')
  }

  return (
    <div className={styles.app}>
      {!isMobile && (
        <Sidebar
          onHistoryClick={() => setShowHistory(true)}
          onHelpClick={() => setShowHelp(true)}
          onHomeClick={handleGoHome}
        />
      )}
      <main className={styles.main}>
        {screen === 'home' ? (
          <HomeScreen
            onStartChat={() => setScreen('chat')}
            onStartForm={() => setScreen('form')}
            onHistory={() => setShowHistory(true)}
            onHelp={() => setShowHelp(true)}
          />
        ) : (
          <>
            <div className={styles.header}>
              <h1>📋 Экспертная система для бизнес-тренера</h1>
              <div className={styles.controls}>
                {isMobile && (
                  <button onClick={() => setShowHistory(true)} className={styles.mobileMenu}>
                    ☰ Меню
                  </button>
                )}
                <button onClick={handleGoHome} className={styles.homeBtn}>
                  🏠 На главную
                </button>
                <div className={styles.modeSwitch}>
                  <button
                    className={screen === 'chat' ? styles.active : ''}
                    onClick={() => setScreen('chat')}
                  >
                    💬 Чат-бот
                  </button>
                  <button
                    className={screen === 'form' ? styles.active : ''}
                    onClick={() => setScreen('form')}
                  >
                    📝 Быстрая форма
                  </button>
                </div>
              </div>
            </div>
            <div className={styles.content}>
              {screen === 'chat' ? (
                <ChatBot onResults={handleNewDiagnosis} />
              ) : (
                <DiagnosticForm onResults={handleNewDiagnosis} />
              )}
            </div>
          </>
        )}
      </main>
      {results && (
        <Results
          data={results}
          onClose={() => setResults(null)}
          onNewDiagnosis={handleGoHome}
        />
      )}
      {showHistory && (
        <History
          onClose={() => setShowHistory(false)}
          onSelect={(s: SessionResult) => {
            setResults(s)
            setShowHistory(false)
          }}
        />
      )}
      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
    </div>
  )
}

export default App