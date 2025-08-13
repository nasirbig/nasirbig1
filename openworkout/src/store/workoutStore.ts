import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { SetEntry, WorkoutSession } from '../types';

export type WorkoutState = {
  currentSession: WorkoutSession | null;
  setEntries: SetEntry[];
  startSession: (templateId?: string | null) => void;
  addSetEntry: (partial: Omit<SetEntry, 'id' | 'sessionId' | 'order'>) => void;
  finishSession: () => void;
  reset: () => void;
};

export const useWorkoutStore = create<WorkoutState>()(
  devtools((set, get) => ({
    currentSession: null,
    setEntries: [],
    startSession: (templateId) => {
      if (get().currentSession) return;
      const session: WorkoutSession = {
        id: uuidv4(),
        templateId: templateId ?? null,
        startedAt: new Date().toISOString(),
        finishedAt: null,
        notes: null
      };
      set({ currentSession: session, setEntries: [] });
    },
    addSetEntry: (partial) => {
      const session = get().currentSession;
      if (!session) return;
      const entry: SetEntry = {
        ...partial,
        id: uuidv4(),
        sessionId: session.id,
        order: get().setEntries.length + 1
      } as SetEntry;
      set({ setEntries: [...get().setEntries, entry] });
    },
    finishSession: () => {
      const session = get().currentSession;
      if (!session) return;
      set({ currentSession: { ...session, finishedAt: new Date().toISOString() } });
    },
    reset: () => set({ currentSession: null, setEntries: [] })
  }))
);