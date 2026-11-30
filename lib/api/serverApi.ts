import { api } from "./api";
import type { Note } from "@/types/note";

interface FetchNotesProps{
    notes: Note[];
    totalPages: number;
}

export async function fetchNotes(query: string, page = 1, perPage = 12, tag?: string): Promise<FetchNotesProps>{
    const response = await api.get<FetchNotesProps>('/notes', {
        params: {
            search: query,
            page,
            perPage,
            ...(tag ? { tag } : {}),
        },
    })
    return {
        notes: response.data.notes,
        totalPages: response.data.totalPages,
    };
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response = await api.get<Note>(`/notes/${id}`);
  return response.data;
}