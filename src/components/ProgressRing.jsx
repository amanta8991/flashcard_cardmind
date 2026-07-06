import styles from './ProgressRing.module.css'

const RADIUS = 26
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function ProgressRing({ current, total }) {
  const pct = total > 0 ? current / total : 0
  const dashOffset = CIRCUMFERENCE * (1 - pct)

  return (
    <div className={styles.wrap}>
      <svg width="64" height="64">
        <circle
          className={styles.bg}
          cx="32"
          cy="32"
          r={RADIUS}
        />
        <circle
          className={styles.fill}
          cx="32"
          cy="32"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <div className={styles.label}>
        {current}/{total}
      </div>
    </div>
  )
}
