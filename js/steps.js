// What the guided tour says. tour.js does the pointing. Steps for pages that only Spanish has are left out for the other languages.
export const TOUR = { key: 'parley.v1', name: 'Parley', when: '#lang', steps: [
  { on: ['.unit.wide', '.rungs'], at: '#/', title: 'Your Spanish course', text: 'Six levels, A1 to C2. A short test finds yours. Every unit practises listening, speaking, reading and writing, and passing a test in all four opens the next level.' },
  { on: ['.map'], at: '#/', title: 'Your four skills', text: 'Each bar fills in as you practise. If one skill falls behind the others, Parley says so and picks something to help.' },
  { on: ['.today'], at: '#/', title: 'Today', text: 'How many answers you have left today, the cards due for review, and mistakes to fix. Things you get wrong come back by themselves.' },
  { on: ['.drill'], at: '#/tenses', title: 'Tense drills', text: 'Spot a tense, choose it, build it, or move a sentence into another one. Every answer says why.' },
  { on: ['.guide'], at: '#/tenses', title: 'How each tense works', text: 'Open one to see when it\'s used, how to build it, and which tense it gets mixed up with.' },
  { on: ['.rungs'], at: '#/myp', title: 'MYP', text: 'For school: phases 1 to 6, with a task for each of the four criteria, and a rubric in plain words that you can rewrite.' },
  { on: ['.thread'], at: '#/scenes', title: 'Everyday situations', text: 'A café, a station, a restaurant and more. Learn ten phrases, then talk your way through the scene.' },
  { on: ['[data-pack=new]'], at: '#/scenes', title: 'Your own phrases', text: 'Paste a list, such as this week\'s vocabulary from class, and Parley makes lessons out of it.' },
  { on: ['#book'], at: '#/', title: 'Phrasebook', text: 'Look up any word or phrase, and see how well you know it.' },
  { on: ['#lang'], at: '#/', title: 'Change language', text: 'Spanish has the full course. French, German and Italian have the everyday situations. Each keeps its own progress.' },
  { on: ['#settings'], at: '#/', title: 'Settings', text: 'The accent you hear, your daily goal, backups, and optional feedback from Claude. This tour is in here too.' },
] };
