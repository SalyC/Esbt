import styles from './Sidebar.module.css'

interface SidebarProps {
  onHistoryClick: () => void
  onHelpClick: () => void
  onHomeClick: () => void
}

const Sidebar = ({ onHistoryClick, onHelpClick, onHomeClick }: SidebarProps) => (
  <aside className={styles.sidebar}>
    <div className={styles.logo}>
      <h2 onClick={onHomeClick} style={{ cursor: 'pointer' }}>🎯 ЭСБТ</h2>
      <p>Экспертная система для бизнес-тренера</p>
    </div>
    <nav className={styles.nav}>
      <h3>📚 Категории тренингов</h3>
      <ul>
        <li>Командообразование</li>
        <li>Лидерство</li>
        <li>Agile</li>
        <li>Продажи</li>
        <li>Коммуникации</li>
        <li>Стратегия</li>
      </ul>
      <button className={styles.historyBtn} onClick={onHistoryClick}>
        📅 История сессий
      </button>
      <button className={styles.historyBtn} onClick={onHelpClick}>
        📖 Справка
      </button>
    </nav>
  </aside>
)

export default Sidebar