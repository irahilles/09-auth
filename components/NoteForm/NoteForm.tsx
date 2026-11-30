'use client'

import css from './NoteForm.module.css';
import type { NoteTag } from '@/types/note';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createNote, InitialValuesProps } from '@/lib/api/clientApi';
import { useRouter } from 'next/navigation';
import { useCreateDraft } from '@/lib/store/noteStore';

type NoteFormProps = {
  tags: NoteTag[];
};


export default function NoteForm({tags}: NoteFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { draft, setDraft, clearDraft } = useCreateDraft();
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    });
  };
  
  const { mutate, isError, error, isPending } = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      clearDraft();
      await queryClient.invalidateQueries({ queryKey: ["notes"] });
      router.push("/notes/filter/all");
    },
  });

   const handleSubmit = (formData: FormData) => {
    const values: InitialValuesProps = {
      title: String(formData.get("title") ?? ""),
      content: String(formData.get("content") ?? ""),
      tag: String(formData.get("tag") ?? "") as NoteTag,
    };
    mutate(values);
  };
  
  const handleCancel = () => {
    router.push('/notes/filter/all');
  }

    return (
      <form action={handleSubmit}>
        <div className={css.formGroup}>
    <label htmlFor="title">Title</label>
    <input id="title" type="text" name="title" className={css.input} defaultValue={draft?.title} onChange={handleChange}/>
  </div>

  <div className={css.formGroup}>
    <label htmlFor="content">Content</label>
    <textarea id="content" name="content" rows={8} className={css.textarea} defaultValue={draft?.content} onChange={handleChange}/>
  </div>
        
      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select id="tag" name="tag" className={css.select} defaultValue={draft?.tag} onChange={handleChange}>
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      <div className={css.actions}>
        {isError && (
          <p className={css.error} role="alert">
            There was an error: {error.message}
          </p>
        )}

        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className={css.submitButton}
          disabled={isPending}
        >
          {isPending ? "Adding..." : "Create note"}
        </button>
      </div>
      </form>
    )
}