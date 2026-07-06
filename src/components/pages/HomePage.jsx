import { STUDY_STATS } from '../../data/decks'
import styles from './HomePage.module.css'

export default function HomePage({ decks, onSwitchDeck }) {
  const maxWeek = Math.max(...STUDY_STATS.lastWeek, 1)

  return (
    <div className={styles.page}>
      <div className={styles.greeting}>
        <h1 className={styles.title}>Welcome back! 👋</h1>
        <p className={styles.sub}>
          You have {decks.reduce((s, d) => s + d.cards.length, 0)} cards across {decks.length} decks. Keep up the streak!
        </p>
      </div>

      {/* Stats strip */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.accent}`}>
          <div className={styles.slabel}>Cards studied today</div>
          <div className={styles.sval}>24</div>
          <div className={`${styles.strend} ${styles.trendUp}`}>↑ 6 more than yesterday</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.slabel}>Current streak</div>
          <div className={styles.sval}>{STUDY_STATS.streak} days 🔥</div>
          <div className={styles.ssub}>Best: {STUDY_STATS.bestStreak} days</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.slabel}>Accuracy rate</div>
          <div className={styles.sval}>{STUDY_STATS.accuracy}%</div>
          <div className={`${styles.strend} ${styles.trendUp}`}>↑ 3% this week</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.slabel}>Cards mastered</div>
          <div className={styles.sval}>{STUDY_STATS.masteredCards}/{STUDY_STATS.totalStudied}</div>
          <div className={styles.ssub}>{Math.round((STUDY_STATS.masteredCards / STUDY_STATS.totalStudied) * 100)}% complete</div>
        </div>
      </div>

      <div className={styles.twoCol}>
        {/* Recent decks */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Pick up where you left off</div>
          {decks.slice(0, 3).map((deck, i) => (
            <div key={deck.id} className={styles.deckRow} style={{ borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
              <span className={styles.deckIcon}>{deck.icon}</span>
              <div className={styles.deckInfo}>
                <div className={styles.deckName}>{deck.name}</div>
                <div className={styles.deckSub}>{deck.cards.length} cards</div>
              </div>
              <button className={styles.studyBtn} onClick={() => onSwitchDeck(deck.id)}>Study</button>
            </div>
          ))}
        </div>

        {/* Weekly bar chart */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>This week</div>
          <div className={styles.barChart}>
            {STUDY_STATS.lastWeek.map((v, i) => (
              <div key={i} className={styles.barCol}>
                <div className={styles.barValue}>{v}</div>
                <div className={styles.barFill} style={{ height: `${(v / maxWeek) * 100}%`, minHeight: 4 }} />
                <div className={styles.barLabel}>{STUDY_STATS.weekLabels[i]}</div>
              </div>
            ))}
          </div>
          <div className={styles.barTotal}>
            Total: <strong>{STUDY_STATS.lastWeek.reduce((a, b) => a + b, 0)} cards</strong>
          </div>
        </div>
      </div>

      {/* Activity heatmap */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>Study activity (last 7 weeks)</div>
        <div className={styles.activityRow}>
          {STUDY_STATS.activity.map((v, i) => (
            <div key={i} className={`${styles.actDay} ${v > 0 ? styles[`l${Math.min(4, v + 1)}`] : ''}`} />
          ))}
        </div>
        <div className={styles.actLegend}>Less &nbsp;□□□□ More</div>
      </div>
    </div>
  )
}
