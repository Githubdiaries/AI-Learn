export const mockData = {
  Prepositions: {
    lesson: {
      title: 'Understanding Prepositions',
      content: `Prepositions are words that show the relationship between a noun or pronoun and other words in a sentence. They often indicate location, direction, time, or manner. Common prepositions include: in, on, at, under, over, between, beside, behind, and through.\n\nFor example: "The cat is **on** the table" or "The ball rolled **under** the bed." Prepositions help us understand where things are and how they relate to each other in space and time.\n\nMastering prepositions is essential for clear communication. They might seem small, but they make a big difference in the meaning of your sentences!`,
      image: 'https://images.pexels.com/photos/6985001/pexels-photo-6985001.jpeg'
    },
    mainQuiz: [
      {
        id: 'prep_main_1',
        question: 'The cat is hiding _____ the bed.',
        options: ['under', 'on', 'above', 'through'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'prep_main_2',
        question: 'She walked _____ the park to get home.',
        options: ['between', 'through', 'under', 'beside'],
        correctIndex: 1,
        difficulty: 'medium'
      },
      {
        id: 'prep_main_3',
        question: 'The book is _____ the table and the chair.',
        options: ['under', 'between', 'behind', 'above'],
        correctIndex: 1,
        difficulty: 'medium'
      },
      {
        id: 'prep_main_4',
        question: 'He jumped _____ the fence with ease.',
        options: ['through', 'between', 'over', 'under'],
        correctIndex: 2,
        difficulty: 'hard'
      },
      {
        id: 'prep_main_5',
        question: 'The plane flew _____ the clouds.',
        options: ['under', 'beside', 'above', 'between'],
        correctIndex: 2,
        difficulty: 'hard'
      }
    ],
    simpleQuiz: [
      {
        id: 'prep_simple_1',
        question: 'The ball is _____ the box.',
        options: ['in', 'through', 'between', 'beside'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'prep_simple_2',
        question: 'The cat sits _____ the mat.',
        options: ['on', 'above', 'through', 'between'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'prep_simple_3',
        question: 'She is standing _____ the door.',
        options: ['at', 'through', 'above', 'between'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'prep_simple_4',
        question: 'The dog ran _____ the house.',
        options: ['into', 'above', 'between', 'beside'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'prep_simple_5',
        question: 'The picture is _____ the wall.',
        options: ['on', 'through', 'between', 'under'],
        correctIndex: 0,
        difficulty: 'easy'
      }
    ],
    videos: [
      { id: 1, title: 'Prepositions of Place', url: 'https://www.youtube.com/embed/IeN7XMMZFj0' },
      { id: 2, title: 'Common Prepositions Explained', url: 'https://www.youtube.com/embed/B1p23BWdHmQ' },
      { id: 3, title: 'Prepositions in Everyday English', url: 'https://www.youtube.com/embed/xWPZSu-5VgA' }
    ]
  },
  Tenses: {
    lesson: {
      title: 'Mastering Verb Tenses',
      content: `Tenses tell us when an action happens - in the past, present, or future. There are three main tenses: Past (happened before), Present (happening now), and Future (will happen later).\n\nFor example: "I **walked** yesterday" (Past), "I **walk** every day" (Present), "I **will walk** tomorrow" (Future). Each main tense also has variations like continuous and perfect forms.\n\nUsing the correct tense helps your listener or reader understand exactly when something happened. It's like giving your sentences a timeline!`,
      image: 'https://images.pexels.com/photos/7135024/pexels-photo-7135024.jpeg'
    },
    mainQuiz: [
      {
        id: 'tense_main_1',
        question: 'She _____ to school every day.',
        options: ['go', 'goes', 'going', 'gone'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'tense_main_2',
        question: 'They _____ the movie last night.',
        options: ['watch', 'watches', 'watched', 'watching'],
        correctIndex: 2,
        difficulty: 'medium'
      },
      {
        id: 'tense_main_3',
        question: 'I _____ my homework right now.',
        options: ['do', 'am doing', 'did', 'will do'],
        correctIndex: 1,
        difficulty: 'medium'
      },
      {
        id: 'tense_main_4',
        question: 'By next year, she _____ her degree.',
        options: ['completes', 'completed', 'will have completed', 'completing'],
        correctIndex: 2,
        difficulty: 'hard'
      },
      {
        id: 'tense_main_5',
        question: 'He _____ for three hours when I called.',
        options: ['studies', 'had been studying', 'study', 'studied'],
        correctIndex: 1,
        difficulty: 'hard'
      }
    ],
    simpleQuiz: [
      {
        id: 'tense_simple_1',
        question: 'I _____ happy today.',
        options: ['am', 'was', 'will', 'been'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'tense_simple_2',
        question: 'She _____ a book yesterday.',
        options: ['reads', 'read', 'reading', 'will read'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'tense_simple_3',
        question: 'We _____ play tomorrow.',
        options: ['will', 'did', 'are', 'been'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'tense_simple_4',
        question: 'He _____ his lunch now.',
        options: ['eat', 'eats', 'ate', 'eaten'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'tense_simple_5',
        question: 'They _____ to the park last week.',
        options: ['go', 'goes', 'went', 'going'],
        correctIndex: 2,
        difficulty: 'easy'
      }
    ],
    videos: [
      { id: 1, title: 'English Tenses Explained', url: 'https://www.youtube.com/embed/M2aAwsSDYXw' },
      { id: 2, title: 'Past, Present, Future Tenses', url: 'https://www.youtube.com/embed/J71830BaoOQ' },
      { id: 3, title: 'Tenses Made Easy', url: 'https://www.youtube.com/embed/MkMW68R6wUo' }
    ]
  },
  Verbs: {
    lesson: {
      title: 'Action Words: Verbs',
      content: `Verbs are action words that tell us what someone or something is doing. They are the heart of every sentence! Common verbs include: run, jump, eat, sleep, think, and speak.\n\nVerbs can be action verbs (like "kick" or "dance") or state verbs (like "know" or "believe"). Every sentence needs a verb to be complete. For example: "The dog **barks** loudly" or "I **love** ice cream."\n\nVerbs can change form based on tense and subject. Understanding verbs is key to building strong, clear sentences!`,
      image: 'https://images.pexels.com/photos/7135057/pexels-photo-7135057.jpeg'
    },
    mainQuiz: [
      {
        id: 'verb_main_1',
        question: 'Which word is a verb? "The bird flies high."',
        options: ['bird', 'flies', 'high', 'the'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'verb_main_2',
        question: 'Choose the correct verb form: "She _____ beautifully."',
        options: ['sing', 'sings', 'singing', 'sang'],
        correctIndex: 1,
        difficulty: 'medium'
      },
      {
        id: 'verb_main_3',
        question: 'Identify the verb: "They quickly finished their work."',
        options: ['They', 'quickly', 'finished', 'work'],
        correctIndex: 2,
        difficulty: 'medium'
      },
      {
        id: 'verb_main_4',
        question: 'Which sentence has a helping verb?',
        options: ['She runs fast.', 'He is reading.', 'They play soccer.', 'I like pizza.'],
        correctIndex: 1,
        difficulty: 'hard'
      },
      {
        id: 'verb_main_5',
        question: 'What type of verb is "seem" in: "You seem tired"?',
        options: ['Action verb', 'Linking verb', 'Helping verb', 'Modal verb'],
        correctIndex: 1,
        difficulty: 'hard'
      }
    ],
    simpleQuiz: [
      {
        id: 'verb_simple_1',
        question: 'Which is a verb: "The cat sleeps."',
        options: ['The', 'cat', 'sleeps', 'none'],
        correctIndex: 2,
        difficulty: 'easy'
      },
      {
        id: 'verb_simple_2',
        question: 'Pick the verb: "I eat apples."',
        options: ['I', 'eat', 'apples', 'none'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'verb_simple_3',
        question: 'Find the verb: "Birds fly."',
        options: ['Birds', 'fly', 'both', 'none'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'verb_simple_4',
        question: 'What is the verb: "She jumps high."',
        options: ['She', 'jumps', 'high', 'none'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'verb_simple_5',
        question: 'Choose the verb: "We play games."',
        options: ['We', 'play', 'games', 'none'],
        correctIndex: 1,
        difficulty: 'easy'
      }
    ],
    videos: [
      { id: 1, title: 'What Are Verbs?', url: 'https://www.youtube.com/embed/LLgOjXrmSWw' },
      { id: 2, title: 'Action Verbs for Kids', url: 'https://www.youtube.com/embed/SWMk7Vx1xQI' },
      { id: 3, title: 'Verbs Song', url: 'https://www.youtube.com/embed/9tOMzUy_HpQ' }
    ]
  },
  Articles: {
    lesson: {
      title: 'Using Articles: A, An, The',
      content: `Articles are small words (a, an, the) that come before nouns. They help us understand if we're talking about something specific or general. "A" and "an" are indefinite articles (any one), while "the" is a definite article (a specific one).\n\nUse "a" before consonant sounds ("a dog"), "an" before vowel sounds ("an apple"), and "the" when referring to something specific ("the moon"). For example: "I saw **a** bird" (any bird) vs. "I saw **the** bird" (a specific bird).\n\nArticles might be tiny, but they're important! They help make your meaning clear and your sentences sound natural.`,
      image: 'https://images.pexels.com/photos/792615/pexels-photo-792615.jpeg'
    },
    mainQuiz: [
      {
        id: 'article_main_1',
        question: 'I saw _____ elephant at the zoo.',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'article_main_2',
        question: '_____ sun rises in the east.',
        options: ['A', 'An', 'The', 'No article'],
        correctIndex: 2,
        difficulty: 'medium'
      },
      {
        id: 'article_main_3',
        question: 'She wants to be _____ engineer.',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 1,
        difficulty: 'medium'
      },
      {
        id: 'article_main_4',
        question: 'I need _____ advice about _____ problem.',
        options: ['a, the', 'an, a', 'the, the', 'no article, the'],
        correctIndex: 3,
        difficulty: 'hard'
      },
      {
        id: 'article_main_5',
        question: 'Which is correct: "He plays _____ piano well."',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 2,
        difficulty: 'hard'
      }
    ],
    simpleQuiz: [
      {
        id: 'article_simple_1',
        question: 'I have _____ cat.',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'article_simple_2',
        question: 'That is _____ apple.',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'article_simple_3',
        question: '_____ dog is cute.',
        options: ['A', 'An', 'The', 'No article'],
        correctIndex: 2,
        difficulty: 'easy'
      },
      {
        id: 'article_simple_4',
        question: 'I see _____ bird.',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'article_simple_5',
        question: 'This is _____ umbrella.',
        options: ['a', 'an', 'the', 'no article'],
        correctIndex: 1,
        difficulty: 'easy'
      }
    ],
    videos: [
      { id: 1, title: 'Articles A, An, The Explained', url: 'https://www.youtube.com/embed/RD4kKOO-PxM' },
      { id: 2, title: 'When to Use A or An', url: 'https://www.youtube.com/embed/1cWdFSwvP-s' },
      { id: 3, title: 'Definite and Indefinite Articles', url: 'https://www.youtube.com/embed/tPsI4dFPPwc' }
    ]
  },
  Nouns: {
    lesson: {
      title: 'All About Nouns',
      content: `Nouns are naming words. They name people, places, things, or ideas. Examples include: teacher, London, book, happiness. Nouns can be common (any person, place, or thing) or proper (specific names, like "Sarah" or "Paris").\n\nNouns can be singular (one: cat) or plural (more than one: cats). They can be concrete (things you can touch, like "chair") or abstract (ideas you can't touch, like "love"). For example: "My **sister** loves **music**" (both are nouns!).\n\nEvery sentence has at least one noun. They're the building blocks of language, naming everything around us!`,
      image: 'https://images.pexels.com/photos/6985001/pexels-photo-6985001.jpeg'
    },
    mainQuiz: [
      {
        id: 'noun_main_1',
        question: 'Which word is a noun? "The big house is beautiful."',
        options: ['big', 'house', 'is', 'beautiful'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'noun_main_2',
        question: 'What type of noun is "London"?',
        options: ['Common noun', 'Proper noun', 'Abstract noun', 'Collective noun'],
        correctIndex: 1,
        difficulty: 'medium'
      },
      {
        id: 'noun_main_3',
        question: 'Identify the abstract noun: "Her happiness was contagious."',
        options: ['Her', 'happiness', 'was', 'contagious'],
        correctIndex: 1,
        difficulty: 'medium'
      },
      {
        id: 'noun_main_4',
        question: 'Which is a collective noun?',
        options: ['dogs', 'pack', 'running', 'quickly'],
        correctIndex: 1,
        difficulty: 'hard'
      },
      {
        id: 'noun_main_5',
        question: 'How many nouns: "The brave soldier showed great courage in battle."',
        options: ['2', '3', '4', '5'],
        correctIndex: 1,
        difficulty: 'hard'
      }
    ],
    simpleQuiz: [
      {
        id: 'noun_simple_1',
        question: 'Find the noun: "The cat runs."',
        options: ['The', 'cat', 'runs', 'none'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'noun_simple_2',
        question: 'Which is a noun: "I like apples."',
        options: ['I', 'like', 'apples', 'none'],
        correctIndex: 2,
        difficulty: 'easy'
      },
      {
        id: 'noun_simple_3',
        question: 'Pick the noun: "Sarah is happy."',
        options: ['Sarah', 'is', 'happy', 'none'],
        correctIndex: 0,
        difficulty: 'easy'
      },
      {
        id: 'noun_simple_4',
        question: 'What is the noun: "The book is red."',
        options: ['The', 'book', 'red', 'is'],
        correctIndex: 1,
        difficulty: 'easy'
      },
      {
        id: 'noun_simple_5',
        question: 'Find the noun: "Dogs bark loudly."',
        options: ['Dogs', 'bark', 'loudly', 'none'],
        correctIndex: 0,
        difficulty: 'easy'
      }
    ],
    videos: [
      { id: 1, title: 'What Are Nouns?', url: 'https://www.youtube.com/embed/1hJRfCD4vJU' },
      { id: 2, title: 'Types of Nouns Explained', url: 'https://www.youtube.com/embed/EBKIQmupbK8' },
      { id: 3, title: 'Nouns for Kids', url: 'https://www.youtube.com/embed/bFP57bU_9b0' }
    ]
  }
};

export const topicsList = ['Prepositions', 'Tenses', 'Verbs', 'Articles', 'Nouns'];