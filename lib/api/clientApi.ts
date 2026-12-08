import type { Note } from "@/types/note";
import { api } from "./api";
import { User } from "@/types/user";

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

export interface InitialValuesProps{
    title: string;
    content: string;
    tag: string;
}

export async function createNote(values: InitialValuesProps): Promise<Note> {
  const response = await api.post<Note>("/notes", values);
  return response.data;
}

export async function deleteNote(id: string) {
    const response = await api.delete<Note>(`/notes/${id}`);
    return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response = await api.get<Note>(`/notes/${id}`);
  return response.data;
}

interface RegisterRequest {
  email: string;
  password: string;
}

export async function register(values: RegisterRequest):Promise<User> {
    const response = await api.post<User>("/auth/register", values);
    return response.data;
}

export async function getMe(): Promise<User> {
  const response = await api.get<User>("/users/me");
  return response.data;
}

interface CheckSessionResponse {
  success: boolean;
}

export async function checkSession(): Promise<boolean> {
    const response = await api.get<CheckSessionResponse>("/auth/session");
    return response.data.success;
}

export async function logout(): Promise<void> {
    await api.post('/auth/logout');
}

interface LoginValues {
  email: string;
  password: string;
}

export async function login(values: LoginValues): Promise<User> {
  const response = await api.post<User>("/auth/login", values);
  return response.data;
}
export type UpdateMeValues = Partial<
  Pick<User, "email" | "username" | "avatar">
>;

export async function updateMe(values: UpdateMeValues): Promise<User> {
  const response = await api.patch<User>("/users/me", values);
  return response.data;
}