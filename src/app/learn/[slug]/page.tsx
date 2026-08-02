import { getChapter, courseModules } from '@/data/course-structure';
import { notFound } from 'next/navigation';
import { ChapterContent } from '@/components/ui/ChapterContent';
import { InteractiveChapter } from '@/components/ui/InteractiveChapter';

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = getChapter(slug);
  if (!result) notFound();

  return (
    <ChapterContent>
      <InteractiveChapter slug={slug} />
    </ChapterContent>
  );
}

export function generateStaticParams() {
  return courseModules.flatMap((mod) =>
    mod.chapters.map((ch) => ({ slug: ch.slug }))
  );
}
