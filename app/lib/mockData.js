export const topicOrder = ['Prepositions', 'Tenses', 'Verbs', 'Articles', 'Nouns'];

const makeSimple = (base, topic) =>
  Array.from({ length: 5 }).map((_, i) => ({
    id: `${topic}-easy-${i + 1}`,
    difficulty: 'easy',
    question: `${base} (Easy ${i + 1})`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex: i % 4
  }));

export const mockData = {
  Prepositions: {
    lesson: { title: 'Prepositions', image: 'https://images.pexels.com/photos/6985001/pexels-photo-6985001.jpeg', content: 'Prepositions show relation in place, time, and direction. Words like in, on, under, behind, and across make sentences precise.\n\nUse them carefully: “The book is on the desk,” and “We walked through the park.” Tiny words, big meaning.\n\nWhen prepositions are right, grammar feels natural and clear.' },
    mainQuiz: [
      { id: 'p1', difficulty: 'easy', question: 'The cat is ___ the table.', options: ['on', 'through', 'between', 'from'], correctIndex: 0 },
      { id: 'p2', difficulty: 'medium', question: 'We drove ___ the tunnel.', options: ['through', 'against', 'above', 'behind'], correctIndex: 0 },
      { id: 'p3', difficulty: 'medium', question: 'The lamp is ___ the sofa.', options: ['beside', 'about', 'into', 'for'], correctIndex: 0 },
      { id: 'p4', difficulty: 'tough', question: 'He stood ___ all odds.', options: ['against', 'with', 'at', 'to'], correctIndex: 0 },
      { id: 'p5', difficulty: 'tough', question: 'The bird flew ___ the valley.', options: ['over', 'at', 'off', 'onto'], correctIndex: 0 }
    ],
    simpleQuiz: makeSimple('Choose the correct preposition', 'prep'),
    videos: [
      { title: 'Prepositions in English', url: 'https://www.youtube.com/embed/IeN7XMMZFj0' },
      { title: 'Prepositions of place', url: 'https://www.youtube.com/embed/B1p23BWdHmQ' },
      { title: 'Common prepositions', url: 'https://www.youtube.com/embed/xWPZSu-5VgA' }
    ]
  },
  Tenses: { lesson: { title: 'Tenses', image: 'https://images.pexels.com/photos/7135024/pexels-photo-7135024.jpeg', content: 'Tenses tell time: past, present, future.\n\nAccurate tense choice helps readers follow your timeline.\n\nPractice changing verb forms to match the moment.' }, mainQuiz: [
    { id: 't1', difficulty: 'easy', question: 'She ___ every day.', options: ['runs', 'ran', 'will run', 'running'], correctIndex: 0 },
    { id: 't2', difficulty: 'medium', question: 'They ___ yesterday.', options: ['play', 'played', 'playing', 'plays'], correctIndex: 1 },
    { id: 't3', difficulty: 'medium', question: 'I ___ now.', options: ['am studying', 'studied', 'study', 'will study'], correctIndex: 0 },
    { id: 't4', difficulty: 'tough', question: 'By 2028, she ___.', options: ['will have graduated', 'graduates', 'graduated', 'is graduating'], correctIndex: 0 },
    { id: 't5', difficulty: 'tough', question: 'He ___ for hours when I called.', options: ['had been reading', 'reads', 'read', 'is reading'], correctIndex: 0 }
  ], simpleQuiz: makeSimple('Pick the correct tense form', 'tense'), videos: [
    { title: 'English tenses basics', url: 'https://www.youtube.com/embed/M2aAwsSDYXw' },
    { title: 'Past present future', url: 'https://www.youtube.com/embed/J71830BaoOQ' },
    { title: 'Tenses made easy', url: 'https://www.youtube.com/embed/MkMW68R6wUo' }
  ] },
  Verbs: { lesson: { title: 'Verbs', image: 'https://images.pexels.com/photos/7135057/pexels-photo-7135057.jpeg', content: 'Verbs are action or state words in every sentence.\n\nThey can be main verbs, helping verbs, and linking verbs.\n\nStrong verb choices make writing vivid.' }, mainQuiz: [
    { id: 'v1', difficulty: 'easy', question: 'Find the verb: “Birds fly.”', options: ['Birds', 'fly', 'the', 'none'], correctIndex: 1 },
    { id: 'v2', difficulty: 'medium', question: 'She ___ beautifully.', options: ['sings', 'sing', 'sangs', 'singed'], correctIndex: 0 },
    { id: 'v3', difficulty: 'medium', question: 'They ___ homework nightly.', options: ['do', 'done', 'dids', 'doing'], correctIndex: 0 },
    { id: 'v4', difficulty: 'tough', question: 'Which has helping verb?', options: ['He is reading.', 'I write.', 'Cats jump.', 'They sing.'], correctIndex: 0 },
    { id: 'v5', difficulty: 'tough', question: '“Seem” in “You seem tired” is', options: ['linking verb', 'action verb', 'noun', 'adjective'], correctIndex: 0 }
  ], simpleQuiz: makeSimple('Identify the verb', 'verb'), videos: [
    { title: 'What are verbs?', url: 'https://www.youtube.com/embed/LLgOjXrmSWw' },
    { title: 'Action verbs', url: 'https://www.youtube.com/embed/SWMk7Vx1xQI' },
    { title: 'Verbs song', url: 'https://www.youtube.com/embed/9tOMzUy_HpQ' }
  ] },
  Articles: { lesson: { title: 'Articles', image: 'https://images.pexels.com/photos/792615/pexels-photo-792615.jpeg', content: 'Articles are a, an, and the.\n\nUse “a/an” for non-specific nouns and “the” for specific nouns.\n\nCorrect articles make English sound natural.' }, mainQuiz: [
    { id: 'a1', difficulty: 'easy', question: 'I saw ___ elephant.', options: ['an', 'a', 'the', 'none'], correctIndex: 0 },
    { id: 'a2', difficulty: 'medium', question: '___ sun is bright.', options: ['The', 'A', 'An', 'No'], correctIndex: 0 },
    { id: 'a3', difficulty: 'medium', question: 'She is ___ engineer.', options: ['an', 'a', 'the', 'no'], correctIndex: 0 },
    { id: 'a4', difficulty: 'tough', question: 'He plays ___ piano.', options: ['the', 'a', 'an', 'none'], correctIndex: 0 },
    { id: 'a5', difficulty: 'tough', question: 'I need ___ advice.', options: ['no article', 'the', 'a', 'an'], correctIndex: 0 }
  ], simpleQuiz: makeSimple('Choose a, an, or the', 'article'), videos: [
    { title: 'Articles explained', url: 'https://www.youtube.com/embed/RD4kKOO-PxM' },
    { title: 'A or An', url: 'https://www.youtube.com/embed/1cWdFSwvP-s' },
    { title: 'Articles lesson', url: 'https://www.youtube.com/embed/tPsI4dFPPwc' }
  ] },
  Nouns: { lesson: { title: 'Nouns', image: 'https://images.pexels.com/photos/6985001/pexels-photo-6985001.jpeg', content: 'Nouns name people, places, things, and ideas.\n\nThey can be common/proper and concrete/abstract.\n\nNouns are the backbone of sentence meaning.' }, mainQuiz: [
    { id: 'n1', difficulty: 'easy', question: 'Which is a noun?', options: ['house', 'quickly', 'is', 'very'], correctIndex: 0 },
    { id: 'n2', difficulty: 'medium', question: '“London” is', options: ['proper noun', 'verb', 'adjective', 'article'], correctIndex: 0 },
    { id: 'n3', difficulty: 'medium', question: 'Abstract noun?', options: ['happiness', 'table', 'cat', 'run'], correctIndex: 0 },
    { id: 'n4', difficulty: 'tough', question: 'Collective noun?', options: ['team', 'dogs', 'jump', 'blue'], correctIndex: 0 },
    { id: 'n5', difficulty: 'tough', question: 'Nouns in “Sara loves music.”', options: ['2', '1', '3', '0'], correctIndex: 0 }
  ], simpleQuiz: makeSimple('Identify the noun', 'noun'), videos: [
    { title: 'Nouns for beginners', url: 'https://www.youtube.com/embed/fJxE0M6W6sQ' },
    { title: 'Types of nouns', url: 'https://www.youtube.com/embed/eQfXf2X8G0o' },
    { title: 'Nouns made easy', url: 'https://www.youtube.com/embed/-vFQ6Kf5r4U' }
  ] }
};
