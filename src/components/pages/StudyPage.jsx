import { useStudySession } from '../../hooks/useStudySession'
import FlipCard from '../FlipCard'
import ProgressRing from '../ProgressRing'
import styles from './StudyPage.module.css'

export default function StudyPage({ decks, activeDeckId, onSwitchDeck }) {
  const deck = decks.find(d => d.id === activeDeckId) || decks[0]
  const session = useStudySession(deck.cards)

  const accuracyPct = session.total > 0
    ? Math.round((session.knownCount / session.total) * 100)
    : 0

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <span>Decks</span> › <span>{deck.name}</span>
      </div>

      <h2 className={styles.title}>{deck.icon} {deck.name}</h2>

      <div className={styles.deckTabs}>
        {decks.map(d => (
          <button
            key={d.id}
            className={`${styles.tab} ${d.id === activeDeckId ? styles.tabActive : ''}`}
            onClick={() => onSwitchDeck(d.id)}
          >
            {d.icon} {d.name}
          </button>
        ))}
      </div>

      <div className={styles.progressRow}>
        <ProgressRing
          current={session.done ? session.total : session.cardIdx}
          total={session.total}
        />
        <div className={styles.progressText}>
          <strong>{session.done ? session.total : session.cardIdx}</strong> of <strong>{session.total}</strong> reviewed
          &nbsp;·&nbsp;
          <span className={styles.known}>{session.knownCount} known</span>
          &nbsp;·&nbsp;
          <span className={styles.learning}>{session.cardIdx - session.knownCount - session.skipCount} learning</span>
        </div>
      </div>

      {session.done ? (
        <div className={styles.done}>
          <div className={styles.doneEmoji}>
            {accuracyPct >= 80 ? '🎉' : accuracyPct >= 50 ? '👍' : '📚'}
          </div>
          <h3>Deck complete!</h3>
          <p>You finished all {session.total} cards in {deck.name}</p>

          <div className={styles.doneStats}>
            <div className={styles.doneStat}>
              <div className={styles.doneVal} style={{ color: 'var(--green)' }}>{session.knownCount}</div>
              <div className={styles.doneLbl}>Knew it</div>
            </div>
            <div className={styles.doneStat}>
              <div className={styles.doneVal} style={{ color: 'var(--red)' }}>
                {session.total - session.knownCount - session.skipCount}
              </div>
              <div className={styles.doneLbl}>Still learning</div>
            </div>
            <div className={styles.doneStat}>
              <div className={styles.doneVal}>{accuracyPct}%</div>
              <div className={styles.doneLbl}>Accuracy</div>
            </div>
          </div>

          <button className={styles.restartBtn} onClick={session.restart}>
            Study again
          </button>
        </div>
      ) : (
        <>
          <FlipCard
            card={session.card}
            flipped={session.flipped}
            animState={session.animState}
            onFlip={session.flip}
          />
          <div className={styles.buttons}>
            <button className={`${styles.btn} ${styles.skip}`}  onClick={() => session.next('skip')}>Skip</button>
            <button className={`${styles.btn} ${styles.again}`} onClick={() => session.next('again')}>Still learning</button>
            <button className={`${styles.btn} ${styles.know}`}  onClick={() => session.next('know')}>I knew this ✓</button>
          </div>
        </>
      )}
    </div>
  )
}
