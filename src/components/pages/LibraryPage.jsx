import { useState } from 'react'
import styles from './LibraryPage.module.css'

export default function LibraryPage({ decks, totalCards, onDeleteCard, onAddCard, onSwitchDeck, showAddForm, onToggleAddForm }) {
  const [deckId, setDeckId]     = useState(decks[0]?.id || '')
  const [word, setWord]         = useState('')
  const [type, setType]         = useState('')
  const [translation, setTrans] = useState('')
  const [example, setExample]   = useState('')

  function handleSave() {
    const ok = onAddCard({ deckId, word, type, translation, example })
    if (ok) {
      setWord('')
      setType('')
      setTrans('')
      setExample('')
      onToggleAddForm()
    }
  }

  function handleCancel() {
    setWord(''); setType(''); setTrans(''); setExample('')
    onToggleAddForm()
  }

  const canSave = word.trim() && translation.trim()

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Card Library</h2>
          <p className={styles.sub}>{totalCards} cards · {decks.length} decks</p>
        </div>
        <button className={styles.addBtn} onClick={onToggleAddForm}>
          {showAddForm ? '✕ Cancel' : '+ Add card'}
        </button>
      </div>

      {showAddForm && (
        <div className={styles.form}>
          <h3 className={styles.formTitle}>New card</h3>
          <div className={styles.formRow}>
            <label>Deck</label>
            <select value={deckId} onChange={e => setDeckId(e.target.value)}>
              {decks.map(d => <option key={d.id} value={d.id}>{d.icon} {d.name}</option>)}
            </select>
          </div>
          <div className={styles.formGrid}>
            <div className={styles.formRow}>
              <label>Word / Phrase *</label>
              <input value={word} onChange={e => setWord(e.target.value)} placeholder="e.g. der Bahnhof" />
            </div>
            <div className={styles.formRow}>
              <label>Type</label>
              <input value={type} onChange={e => setType(e.target.value)} placeholder="e.g. noun, masc." />
            </div>
            <div className={styles.formRow}>
              <label>Translation *</label>
              <input value={translation} onChange={e => setTrans(e.target.value)} placeholder="e.g. train station" />
            </div>
            <div className={styles.formRow}>
              <label>Example</label>
              <input value={example} onChange={e => setExample(e.target.value)} placeholder="e.g. Der Bahnhof ist hier." />
            </div>
          </div>
          <div className={styles.formActions}>
            <button className={styles.cancelBtn} onClick={handleCancel}>Cancel</button>
            <button className={styles.saveBtn} onClick={handleSave} disabled={!canSave}>Save</button>
          </div>
        </div>
      )}

      {decks.map(deck => (
        <div key={deck.id} className={styles.section}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionTitle}>
              {deck.icon} {deck.name}
              <span className={styles.cardCount}>{deck.cards.length}</span>
            </span>
            <button className={styles.studyBtn} onClick={() => onSwitchDeck(deck.id)}>Study</button>
          </div>

          {deck.cards.length === 0 ? (
            <p className={styles.empty}>No cards yet.</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Word</th>
                    <th>Type</th>
                    <th>Translation</th>
                    <th className={styles.hideSmall}>Example</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {deck.cards.map(card => (
                    <tr key={card.id}>
                      <td className={styles.tdBold}>{card.word}</td>
                      <td className={styles.tdMuted}>{card.type || '—'}</td>
                      <td>{card.translation}</td>
                      <td className={`${styles.tdItalic} ${styles.hideSmall}`}>{card.example || '—'}</td>
                      <td>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => onDeleteCard(deck.id, card.id)}
                          title="Remove card"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
