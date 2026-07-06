import { useState } from 'react'
import { INITIAL_DECKS } from '../data/decks'

export function useDecks() {
  const [decks, setDecks] = useState(INITIAL_DECKS)

  const totalCards = decks.reduce((sum, d) => sum + d.cards.length, 0)

  // returns true/false so the form knows whether to close
  function addCard({ deckId, word, type, translation, example }) {
    if (!word.trim() || !translation.trim()) return false

    const card = {
      id: 'c_' + Date.now(),
      word: word.trim(),
      type: type.trim(),
      translation: translation.trim(),
      example: example.trim(),
    }

    setDecks(prev =>
      prev.map(d => d.id === deckId ? { ...d, cards: [...d.cards, card] } : d)
    )
    return true
  }

  function deleteCard(deckId, cardId) {
    setDecks(prev =>
      prev.map(d =>
        d.id === deckId
          ? { ...d, cards: d.cards.filter(c => c.id !== cardId) }
          : d
      )
    )
  }

  function getDeck(id) {
    return decks.find(d => d.id === id) ?? decks[0]
  }

  return { decks, totalCards, addCard, deleteCard, getDeck }
}
