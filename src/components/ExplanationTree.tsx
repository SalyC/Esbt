import type { Rule } from '../engine/types'
import styles from './ExplanationTree.module.css'

interface Props {
  rules: Rule[]
  facts?: Record<string, unknown>
  onClose: () => void
}

const ExplanationTree = ({ rules, facts, onClose }: Props) => (
  <div className={styles.overlay} onClick={onClose}>
    <div className={styles.modal} onClick={e => e.stopPropagation()}>
      <button className={styles.close} onClick={onClose}>✕</button>
      <h2>🧠 Объяснение вывода</h2>
      <div className={styles.facts}>
        <h3>Исходные факты</h3>
        <ul>
          {facts && Object.entries(facts).map(([key, value]) => (
            <li key={key}>{key}: {JSON.stringify(value)}</li>
          ))}
        </ul>
      </div>
      <div className={styles.rules}>
        <h3>Сработавшие правила (по порядку)</h3>
        {rules.length === 0 ? (
          <p>Ни одно правило не сработало.</p>
        ) : (
          <ul>
            {rules.map((rule) => (
              <li key={rule.id}>
                <div className={styles.ruleCard}>
                  <span className={styles.ruleId}>{rule.id}</span>
                  <span className={styles.ruleDesc}>{rule.description || rule.id}</span>
                  <span className={styles.ruleCf}>КУ={rule.cf}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  </div>
)

export default ExplanationTree