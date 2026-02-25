'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      currentUser: null,
      selectedClass: null,
      selectedTopic: null,
      quizScore: 0,
      quizType: 'main',
      simpleQuizAttemptCount: 0,
      videoSource: 'learn',
      lastTopicAttempted: null,
      setCurrentUser: (currentUser) => set({ currentUser }),
      setSelectedClass: (selectedClass) => set({ selectedClass }),
      setSelectedTopic: (selectedTopic) => set({ selectedTopic }),
      setQuizScore: (quizScore) => set({ quizScore }),
      setQuizType: (quizType) => set({ quizType }),
      setVideoSource: (videoSource) => set({ videoSource }),
      setLastTopicAttempted: (lastTopicAttempted) => set({ lastTopicAttempted }),
      incrementSimpleQuizAttempt: () =>
        set((s) => ({ simpleQuizAttemptCount: s.simpleQuizAttemptCount + 1 })),
      resetSimpleQuizAttempt: () => set({ simpleQuizAttemptCount: 0 }),
      logout: () =>
        set({
          currentUser: null,
          selectedClass: null,
          selectedTopic: null,
          quizScore: 0,
          quizType: 'main',
          simpleQuizAttemptCount: 0,
          videoSource: 'learn',
          lastTopicAttempted: null
        })
    }),
    { name: 'grammarpal-store' }
  )
);

export default useStore;
