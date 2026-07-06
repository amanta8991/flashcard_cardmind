import styles from './Topbar.module.css'

const NAV_ITEMS = [
  { key: 'home',    label: 'Home' },
  { key: 'study',   label: 'Study' },
  { key: 'library', label: 'Library' },
  { key: 'stats',   label: 'Stats' },
]

export default function Topbar({ page, onNavigate, onOpenMenu, onAddCard }) {
  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <button className={styles.hamburger} onClick={onOpenMenu} aria-label="Open menu">
          ☰
        </button>
        {/* Logo — visible on mobile only (sidebar hidden) */}
        <button className={styles.mobileLogo} onClick={() => onNavigate('home')}>
          <div className={styles.mobileLogoMark}>CM</div>
          <span className={styles.mobileLogoText}>CardMind</span>
        </button>
      </div>

      {/* Page tabs — hidden on small screens, use drawer instead */}
      <nav className={styles.tabs}>
        {NAV_ITEMS.map(item => (
          <button
            key={item.key}
            className={`${styles.tab} ${page === item.key ? styles.tabActive : ''}`}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className={styles.right}>
        <button className={styles.addBtn} onClick={onAddCard}>
          + Add card
        </button>
      </div>
    </header>
  )
}
