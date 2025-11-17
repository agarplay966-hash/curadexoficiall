import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type QuizAnswersMap } from '@/lib/quiz-data';

type QuizState = {
  answers: Partial<QuizAnswersMap>;
  setAnswer: <K extends keyof QuizAnswersMap>(questionKey: K, answer: QuizAnswersMap[K]) => void;
  reset: () => void;
};

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      answers: {},
      setAnswer: (questionKey, answer) =>
        set((state) => ({
          answers: { ...state.answers, [questionKey]: answer },
        })),
      reset: () => set({ answers: {} }),
    }),
    {
      name: 'curadex-quiz-storage',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
