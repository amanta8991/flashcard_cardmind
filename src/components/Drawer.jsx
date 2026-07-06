import styles from './Drawer.module.css'

const navItems = [
  { key: 'home',    label: 'Home'    },
  { key: 'study',   label: 'Study'   },
  { key: 'library', label: 'Library' },
  { key: 'stats',   label: 'Stats'   },
]

export default function Drawer({ open, page, decks, activeDeckId, onNavigate, onSwitchDeck, onClose }) {
  return (
    <>
      <div className={`${styles.backdrop} ${open ? styles.show : ''}`} onClick={onClose} />

      <div className={`${styles.panel} ${open ? styles.open : ''}`}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <div className={styles.mark}>CM</div>
            <span>CardMind</span>
          </div>
          <button onClick={onClose} className={styles.closeBtn}>✕</button>
        </div>

        <div className={styles.body}>
          {navItems.map(item => (
            <button
              key={item.key}
              className={`${styles.link} ${page === item.key ? styles.active : ''}`}
              onClick={() => onNavigate(item.key)}
            >
              {item.label}
            </button>
          ))}

          <div className={styles.divider} />
          <p className={styles.label}>Decks</p>

          {decks.map(deck => (
            <button
              key={deck.id}
              className={`${styles.link} ${activeDeckId === deck.id && page === 'study' ? styles.active : ''}`}
              onClick={() => onSwitchDeck(deck.id)}
            >
              <span className={styles.dot} style={{ background: deck.color }} />
              {deck.name}
              <span className={styles.count}>{deck.cards.length}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
