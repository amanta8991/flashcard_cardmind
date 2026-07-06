// all the flashcard data lives here so it's easy to add new decks/cards
// without touching component code

export const INITIAL_DECKS = [
  {
    id: 'd1',
    name: 'German Basics',
    icon: '🇩🇪',
    color: '#2563EB',
    cards: [
      { id: 'c1', word: 'Guten Morgen',   type: 'phrase',       translation: 'Good morning',              example: 'Guten Morgen! Wie geht es dir?' },
      { id: 'c2', word: 'Tschüss',        type: 'phrase',       translation: 'Bye (informal)',             example: 'Tschüss, bis morgen!' },
      { id: 'c3', word: 'Entschuldigung', type: 'noun / phrase', translation: 'Excuse me / Sorry',         example: 'Entschuldigung, wo ist der Bahnhof?' },
      { id: 'c4', word: "Wie geht's?",   type: 'phrase',       translation: "How's it going? (informal)", example: "Hey! Wie geht's dir heute?" },
      { id: 'c5', word: 'Danke schön',   type: 'phrase',       translation: 'Thank you very much',        example: 'Danke schön für die Hilfe!' },
    ],
  },
  {
    id: 'd2',
    name: 'Daily Life',
    icon: '🏠',
    color: '#7C3AED',
    cards: [
      { id: 'c6',  word: 'die Miete',       type: 'noun, fem.',  translation: 'The rent',    example: 'Die Miete ist diesen Monat gestiegen.' },
      { id: 'c7',  word: 'einkaufen',       type: 'verb',        translation: 'To shop',     example: 'Ich gehe heute einkaufen.' },
      { id: 'c8',  word: 'der Stundenplan', type: 'noun, masc.', translation: 'Timetable',   example: 'Mein Stundenplan ist sehr voll.' },
      { id: 'c9',  word: 'die Wäsche',      type: 'noun, fem.',  translation: 'Laundry',     example: 'Ich muss die Wäsche waschen.' },
      { id: 'c10', word: 'der Nachbar',     type: 'noun, masc.', translation: 'Neighbour',   example: 'Mein Nachbar ist sehr nett.' },
    ],
  },
  {
    id: 'd3',
    name: 'At Work',
    icon: '💼',
    color: '#059669',
    cards: [
      { id: 'c11', word: 'die Bewerbung',  type: 'noun, fem.',  translation: 'Job application', example: 'Meine Bewerbung ist fertig.' },
      { id: 'c12', word: 'der Lebenslauf', type: 'noun, masc.', translation: 'CV / Resume',     example: 'Mein Lebenslauf ist auf Englisch.' },
      { id: 'c13', word: 'befristet',      type: 'adjective',   translation: 'Fixed-term',      example: 'Die Stelle ist befristet.' },
    ],
  },
  {
    id: 'd4',
    name: 'University',
    icon: '🎓',
    color: '#DC2626',
    cards: [
      { id: 'c14', word: 'die Vorlesung',  type: 'noun, fem.', translation: 'Lecture',     example: 'Die Vorlesung beginnt um 9 Uhr.' },
      { id: 'c15', word: 'die Klausur',    type: 'noun, fem.', translation: 'Written exam', example: 'Meine Klausur ist nächste Woche.' },
      { id: 'c16', word: 'die Bibliothek', type: 'noun, fem.', translation: 'Library',     example: 'Ich lerne in der Bibliothek.' },
    ],
  },
]

// seed stats — just realistic-looking numbers for the stats page
// in a real app this would come from localStorage or a backend
export const STUDY_STATS = {
  totalStudied: 87,
  totalSessions: 34,
  streak: 12,
  bestStreak: 18,
  accuracy: 74,
  masteredCards: 52,
  lastWeek: [18, 25, 12, 30, 22, 8, 15],
  weekLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  activity: Array.from({ length: 49 }, (_, i) =>
    [0, 1, 2, 3, 4][Math.floor(Math.abs(Math.sin(i * 0.7)) * 5)]
  ),
  milestones: [
    { label: 'First card learned',  done: true,  date: 'Jun 1'  },
    { label: '7-day streak',         done: true,  date: 'Jun 8'  },
    { label: '50 cards mastered',    done: true,  date: 'Jun 20' },
    { label: '12-day streak',        done: true,  date: 'Jul 1'  },
    { label: '100 cards mastered',   done: false, date: 'Goal'   },
    { label: 'Complete all 4 decks', done: false, date: 'Goal'   },
  ],
}
