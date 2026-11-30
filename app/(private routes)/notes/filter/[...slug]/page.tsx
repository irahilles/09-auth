import Notes from "./Notes.client";
import { Metadata } from 'next';
import { QueryClient, HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/serverApi";

type NotesPageProps = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: NotesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0]; 
  const pageUrl = `https://08-zustand-coral-psi.vercel.app/notes/${slug.join("/")}`;
  return {
    title: tag ? `Notes - ${tag} | NoteHub` : "All notes | NoteHub",
    description: tag ? `Notes filtered by ${tag}.` : "Browse all notes.",
    openGraph: {
    title: tag ? `Notes tagged ${tag} | NoteHub` : "All notes | NoteHub",
    description: tag ? `Notes filtered by ${tag}.` : "Browse all notes.",
      url: pageUrl,
      images: [{
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub",
      }],
    },
  };
}

const NotesPage = async ({ params }: NotesPageProps) => {
  const queryClient = new QueryClient();

  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0];

  await queryClient.prefetchQuery({
    queryKey: ["notes", "", 1, tag],
    queryFn: () => fetchNotes("", 1, 12, tag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes tag={tag} />
    </HydrationBoundary>
  );
};

export default NotesPage;