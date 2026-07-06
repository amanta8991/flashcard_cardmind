import styles from './FlipCard.module.css'

export default function FlipCard({ card, flipped, animState, onFlip }) {
  if (!card) return null

  const classes = [
    styles.card,
    flipped ? styles.flipped : '',
    animState ? styles[animState] : '',
  ].filter(Boolean).join(' ')

  return (
    <div className={styles.stage}>
      {/* fake cards behind to give a stacked deck feel */}
      <div className={`${styles.stackBg} ${styles.b2}`} />
      <div className={`${styles.stackBg} ${styles.b1}`} />

      <div className={classes} onClick={onFlip}>
        <div className={`${styles.face} ${styles.front}`}>
          <div className={styles.word}>{card.word}</div>
          {card.type && <div className={styles.type}>{card.type}</div>}
          <div className={styles.hint}>Tap to reveal</div>
        </div>

        <div className={`${styles.face} ${styles.back}`}>
          <div className={styles.translation}>{card.translation}</div>
          {card.example && <p className={styles.example}>{card.example}</p>}
        </div>
      </div>
    </div>
  )
}
