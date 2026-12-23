//app\notes\[volumeSlug]\[chapterSlug]\[sectionSlug]\page.tsx
import { notFound } from "next/navigation";

import { notes } from "@/data/notes";
import NoteViewer from "@/features/notes/components/reader/NoteViewer";

type PageProps = {
  params: Promise<{
    volumeSlug: string;
    chapterSlug: string;
    sectionSlug: string;
  }>;
};

export default async function NoteSectionPage({ params }: PageProps) {
  const {
    volumeSlug,
    chapterSlug,
    sectionSlug,
  } = await params;

  const volume = notes[volumeSlug as keyof typeof notes];

  if (!volume) {
    notFound();
  }

  const chapter = volume.chapters.find(
    (item) => item.key === chapterSlug
  );

  if (!chapter) {
    notFound();
  }

  const section = chapter.sections.find(
    (item) => item.slug === sectionSlug
  );

  if (!section) {
    notFound();
  }

  return (
  <NoteViewer
    note={chapter}
    chapters={volume.chapters}
    volumeSlug={volumeSlug}
    chapterSlug={chapterSlug}
    currentSectionSlug={sectionSlug}
  />
);
}
