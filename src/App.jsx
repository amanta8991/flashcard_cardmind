import { useState } from 'react'
import { STUDY_STATS } from './data/decks'
import { useDecks } from './hooks/useDecks'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Drawer from './components/Drawer'
import HomePage from './components/pages/HomePage'
import StudyPage from './components/pages/StudyPage'
import LibraryPage from './components/pages/LibraryPage'
import StatsPage from './components/pages/StatsPage'
import styles from './App.module.css'

export default function App() {
  const [page, setPage] = useState('home')
  const [activeDeckId, setActiveDeckId] = useState('d1')
  const [drawerOpen, setDrawerOpen] = useState(false)
  // controls the add card form in library — lifted here so topbar button can trigger it
  const [showAddForm, setShowAddForm] = useState(false)

  const { decks, totalCards, addCard, deleteCard } = useDecks()

  function navigate(p) {
    setPage(p)
    setDrawerOpen(false)
    setShowAddForm(false)
  }

  function switchDeck(deckId) {
    setActiveDeckId(deckId)
    setPage('study')
    setDrawerOpen(false)
  }

  // slightly annoying but needed — toggles form and redirects to library if not already there
  function toggleAddForm() {
    if (!showAddForm) setPage('library')
    setShowAddForm(v => !v)
  }

  return (
    <div className={styles.app}>
      <Drawer
        open={drawerOpen}
        page={page}
        decks={decks}
        activeDeckId={activeDeckId}
        onNavigate={navigate}
        onSwitchDeck={switchDeck}
        onClose={() => setDrawerOpen(false)}
      />

      <Sidebar
        page={page}
        decks={decks}
        activeDeckId={activeDeckId}
        totalCards={totalCards}
        streak={STUDY_STATS.streak}
        onNavigate={navigate}
        onSwitchDeck={switchDeck}
      />

      <div className={styles.main}>
        <Topbar
          page={page}
          onNavigate={navigate}
          onOpenMenu={() => setDrawerOpen(true)}
          onAddCard={toggleAddForm}
        />

        {page === 'home' && <HomePage decks={decks} onSwitchDeck={switchDeck} />}

        {page === 'study' && (
          <StudyPage
            decks={decks}
            activeDeckId={activeDeckId}
            onSwitchDeck={switchDeck}
          />
        )}

        {page === 'library' && (
          <LibraryPage
            decks={decks}
            totalCards={totalCards}
            showAddForm={showAddForm}
            onAddCard={addCard}
            onDeleteCard={deleteCard}
            onSwitchDeck={switchDeck}
            onToggleAddForm={toggleAddForm}
          />
        )}

        {page === 'stats' && <StatsPage decks={decks} />}
      </div>
    </div>
  )
}
