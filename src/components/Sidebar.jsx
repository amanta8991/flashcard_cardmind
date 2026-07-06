import styles from './Sidebar.module.css'

const navItems = [
  { key: 'home',    label: 'Home' },
  { key: 'study',   label: 'Study' },
  { key: 'library', label: 'Library' },
  { key: 'stats',   label: 'Stats' },
]

export default function Sidebar({ page, decks, activeDeckId, totalCards, streak, onNavigate, onSwitchDeck }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.inner}>
        <button className={styles.logo} onClick={() => onNavigate('home')}>
          <div className={styles.mark}>CM</div>
          <span className={styles.name}>CardMind</span>
        </button>

        <p className={styles.sectionLabel}>Navigation</p>
        <nav>
          {navItems.map(item => (
            <button
              key={item.key}
              className={`${styles.navBtn} ${page === item.key ? styles.navActive : ''}`}
              onClick={() => onNavigate(item.key)}
            >
              {item.label}
              {item.key === 'library' && (
                <span className={styles.badge}>{totalCards}</span>
              )}
            </button>
          ))}
        </nav>

        <hr className={styles.divider} />

        <p className={styles.sectionLabel}>Decks</p>
        {decks.map(deck => (
          <button
            key={deck.id}
            className={`${styles.deckBtn} ${activeDeckId === deck.id && page === 'study' ? styles.deckActive : ''}`}
            onClick={() => onSwitchDeck(deck.id)}
          >
            <span className={styles.dot} style={{ background: deck.color }} />
            <span className={styles.deckName}>{deck.name}</span>
            <span className={styles.deckCount}>{deck.cards.length}</span>
          </button>
        ))}

        <div className={styles.streak}>
          <div className={styles.flame}>🔥</div>
          <div className={styles.streakNum}>{streak}</div>
          <div className={styles.streakLabel}>day streak</div>
        </div>
      </div>
    </aside>
  )
}
