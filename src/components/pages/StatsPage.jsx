import { STUDY_STATS } from '../../data/decks'
import styles from './StatsPage.module.css'

export default function StatsPage({ decks }) {
  const maxWeek = Math.max(...STUDY_STATS.lastWeek, 1)

  const deckProgress = decks.map((d, i) => ({
    ...d,
    mastered: Math.floor(d.cards.length * [0.8, 0.6, 0.4, 0.3][i] || 0.3),
  }))

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Your Stats</h2>
      <p className={styles.sub}>Based on {STUDY_STATS.totalSessions} study sessions</p>

      {/* Overview cards */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.accent}`}>
          <div className={styles.slabel}>Total cards studied</div>
          <div className={styles.sval}>{STUDY_STATS.totalStudied}</div>
          <div className={`${styles.strend} ${styles.up}`}>↑ 23 this week</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.slabel}>Sessions completed</div>
          <div className={styles.sval}>{STUDY_STATS.totalSessions}</div>
          <div className={styles.ssub}>Avg 15 min/session</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.slabel}>Accuracy</div>
          <div className={styles.sval}>{STUDY_STATS.accuracy}%</div>
          <div className={`${styles.strend} ${styles.up}`}>↑ 3% vs last week</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.slabel}>Current streak</div>
          <div className={styles.sval}>{STUDY_STATS.streak} 🔥</div>
          <div className={styles.ssub}>Best: {STUDY_STATS.bestStreak} days</div>
        </div>
      </div>

      <div className={styles.twoCol}>
        {/* Weekly chart */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Cards per day this week</div>
          <div className={styles.barChart}>
            {STUDY_STATS.lastWeek.map((v, i) => (
              <div key={i} className={styles.barCol}>
                <div className={styles.barValue}>{v}</div>
                <div className={styles.barFill} style={{ height: `${(v / maxWeek) * 100}%`, minHeight: 4 }} />
                <div className={styles.barLabel}>{STUDY_STATS.weekLabels[i]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Deck progress */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Deck progress</div>
          {deckProgress.map(d => (
            <div key={d.id} className={styles.progressRow}>
              <div className={styles.progressLabel}>
                <span>{d.icon} {d.name}</span>
                <span className={styles.progressCount}>{d.mastered}/{d.cards.length}</span>
              </div>
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: `${(d.mastered / d.cards.length) * 100}%`, background: d.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity heatmap */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>Study activity</div>
        <div className={styles.activityRow}>
          {STUDY_STATS.activity.map((v, i) => (
            <div key={i} className={`${styles.actDay} ${v > 0 ? styles[`l${Math.min(4, v + 1)}`] : ''}`} />
          ))}
        </div>
        <div className={styles.actLegend}>
          <span>Less</span>
          {[0,1,2,3,4].map(l => (
            <div key={l} className={styles.actLegendDot} style={{ background: ['var(--border)','#bfdbfe','#60a5fa','var(--blue)','var(--blue-dark)'][l] }} />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Milestones */}
      <div className={styles.card}>
        <div className={styles.cardTitle}>Milestones</div>
        {STUDY_STATS.milestones.map((m, i) => (
          <div key={i} className={styles.milestone} style={{ borderBottom: i < STUDY_STATS.milestones.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <span className={styles.milestoneIcon}>{m.done ? '✅' : '⬜'}</span>
            <span className={styles.milestoneLabel} style={{ color: m.done ? 'var(--text)' : 'var(--text3)' }}>{m.label}</span>
            <span className={styles.milestoneDate}>{m.date}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
