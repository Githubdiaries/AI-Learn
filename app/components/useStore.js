import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      // User data
      currentUser: null,
      setCurrentUser: (user) => set({ currentUser: user }),
      
      // Selected class and topic
      selectedClass: null,
      setSelectedClass: (classNum) => set({ selectedClass: classNum }),
      
      selectedTopic: null,
      setSelectedTopic: (topic) => set({ selectedTopic: topic }),
      
      // Quiz data
      quizScore: 0,
      setQuizScore: (score) => set({ quizScore: score }),
      
      quizType: 'main',
      setQuizType: (type) => set({ quizType: type }),
      
      simpleQuizAttemptCount: 0,
      incrementSimpleQuizAttempt: () => set((state) => ({ 
        simpleQuizAttemptCount: state.simpleQuizAttemptCount + 1 
      })),
      resetSimpleQuizAttempt: () => set({ simpleQuizAttemptCount: 0 }),
      
      // Video source tracking
      videoSource: 'learn',
      setVideoSource: (source) => set({ videoSource: source }),
      
      // Last topic attempted
      lastTopicAttempted: null,
      setLastTopicAttempted: (topic) => set({ lastTopicAttempted: topic }),
      
      // Logout
      logout: () => set({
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
    {
      name: 'grammarpal-storage',
    }
  )
);

export default useStore;