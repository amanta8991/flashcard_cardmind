import { useState } from 'react'

// handles everything for a single study session
// the parent just needs to pass in the cards array
export function useStudySession(cards) {
  const [cardIdx, setCardIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [animState, setAnimState] = useState('') // 'in' | 'out' | ''
  const [knownCount, setKnownCount] = useState(0)
  const [skipCount, setSkipCount] = useState(0)
  const [done, setDone] = useState(false)

  const card = cards[cardIdx]
  const total = cards.length

  function flip() {
    setFlipped(f => !f)
  }

  function next(result) {
    if (result === 'know') setKnownCount(k => k + 1)
    if (result === 'skip') setSkipCount(s => s + 1)

    setAnimState('out')
    setTimeout(() => {
      const next = cardIdx + 1
      if (next >= total) {
        setDone(true)
        setAnimState('')
        return
      }
      setCardIdx(next)
      setFlipped(false)
      setAnimState('in')
      // clear animation class after it finishes
      setTimeout(() => setAnimState(''), 400)
    }, 280)
  }

  function restart() {
    setCardIdx(0)
    setFlipped(false)
    setKnownCount(0)
    setSkipCount(0)
    setDone(false)
    setAnimState('')
  }

  return {
    card,
    cardIdx,
    total,
    flipped,
    animState,
    knownCount,
    skipCount,
    done,
    flip,
    next,
    restart,
  }
}
