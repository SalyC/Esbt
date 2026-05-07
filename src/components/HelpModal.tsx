import styles from './HelpModal.module.css'

interface Props {
  onClose: () => void
}

const HelpModal = ({ onClose }: Props) => (
  <div className={styles.overlay} onClick={onClose}>
    <div className={styles.modal} onClick={e => e.stopPropagation()}>
      <button className={styles.close} onClick={onClose}>✕</button>
      <h2>📖 Справка</h2>
      <div className={styles.content}>
        <h3>Как работает система?</h3>
        <p>
          Экспертная система для бизнес-тренера (ЭСБТ) помогает подобрать тренинг на основе
          диагностики потребностей клиента. Используется база знаний с 50 программами,
          20 проблемами и 40 правилами.
        </p>
        <h3>Режимы работы</h3>
        <ul>
          <li><strong>Чат-бот</strong> – пошаговый опрос с подсказками и промежуточными выводами.</li>
          <li><strong>Быстрая форма</strong> – заполните все поля сразу и получите результат.</li>
        </ul>
        <h3>Что вы получите?</h3>
        <ul>
          <li>Диагноз основных проблем</li>
          <li>Рекомендованный тренинг с длительностью и стоимостью</li>
          <li>Методические материалы и упражнения</li>
          <li>План обучения</li>
        </ul>
      </div>
    </div>
  </div>
)

export default HelpModal