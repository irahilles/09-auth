import css from './CreateNote.module.css';
import NoteForm from '@/components/NoteForm/NoteForm';
import { Metadata } from 'next';
import type { NoteTag } from "@/types/note";

export const metadata: Metadata = {
  title: 'Create note',
  description: "Create a new note",
  openGraph: {
title: "Create note",
description: 'Create a new note',
url: "https://08-zustand-coral-psi.vercel.app/notes/action/create",
    images: [{
      url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
      width: 1200,
      height: 630,
      alt: "Create a new note",
    }]
  }
};

const tags: NoteTag[] = [
  "Todo",
  "Work",
  "Personal",
  "Meeting",
  "Shopping",
];

export default function CreateNote() {
    return (
        <main className={css.main}>
  <div className={css.container}>
    <h1 className={css.title}>Create note</h1>
      <NoteForm tags={tags} />
  </div>
</main>
    )
}