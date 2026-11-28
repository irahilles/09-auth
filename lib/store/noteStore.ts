import { NoteTag } from '@/types/note';
import { create } from 'zustand';
import { InitialValuesProps } from '../api';
import { persist } from 'zustand/middleware';

const initialDraft: InitialValuesProps = {
  title: '',
  content: '',
  tag: 'Todo',
};

type CreateDraft = {
    draft: InitialValuesProps;
    setDraft: (note: InitialValuesProps) => void;
    clearDraft: () => void;
}

export const useCreateDraft = create<CreateDraft>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note) => set(() => ({ draft: note })),
      clearDraft: () => set(() => ({ draft: initialDraft })),
    }),
    {
      name: 'note-draft',
      partialize: (state) => ({ draft: state.draft }),
    },
  ),
);