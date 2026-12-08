import { api } from "./api";
import type { Note } from "@/types/note";
import { User } from "@/types/user";
import { cookies} from "next/headers";
import { cache } from "react";
import type { AxiosResponse } from "axios";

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

export const getMe = cache(async (): Promise<User> => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");

  const response = await api.get<User>("/users/me", {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return response.data;
});

interface CheckSessionResponse {
  success: boolean;
}

export async function checkSession(): Promise<AxiosResponse<CheckSessionResponse>> {
  const cookieStore = await cookies();
  return api.get<CheckSessionResponse>("/auth/session", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
}