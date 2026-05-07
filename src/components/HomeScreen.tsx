import styles from './HomeScreen.module.css'

interface Props {
  onStartChat: () => void
  onStartForm: () => void
  onHistory: () => void
  onHelp: () => void
}

const HomeScreen = ({ onStartChat, onStartForm, onHistory, onHelp }: Props) => (
  <div className={styles.container}>
    <div className={styles.hero}>
      <h1 className={styles.title}>🎯 ЭСБТ</h1>
      <p className={styles.subtitle}>Экспертная система для бизнес-тренера</p>
      <p className={styles.description}>
        Диагностика проблем, подбор тренинга, методические материалы и готовый план обучения
      </p>
    </div>
    <div className={styles.actions}>
      <button onClick={onStartChat} className={styles.primaryBtn}>
        💬 Начать диагностику (чат-бот)
      </button>
      <button onClick={onStartForm} className={styles.secondaryBtn}>
        📝 Быстрая форма
      </button>
      <button onClick={onHistory} className={styles.secondaryBtn}>
        📅 История сессий
      </button>
      <button onClick={onHelp} className={styles.secondaryBtn}>
        📖 Справка
      </button>
    </div>
    <div className={styles.footer}>
      <p>Система подбирает тренинги по 50+ программам и 40+ правилам</p>
    </div>
  </div>
)

export default HomeScreen