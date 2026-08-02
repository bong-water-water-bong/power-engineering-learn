'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getChapter } from '@/data/course-structure';
import { useVoice } from '@/hooks/useVoice';
import { useProgress } from '@/hooks/useProgress';
import { VoiceControls } from '@/components/voice/VoiceControls';
import { Quiz } from '@/components/quiz/Quiz';
import { QuizQuestion } from '@/lib/types';

// Demo quiz data — in production this comes from the content files
const demoQuizzes: Record<string, QuizQuestion[]> = {
  'introduction-to-boilers': [
    { id: '1', question: 'What is the primary purpose of a boiler?', options: ['Generate electricity directly', 'Produce steam or hot water under pressure', 'Store fuel for combustion', 'Cool process fluids'], correctIndex: 1, explanation: 'A boiler\'s primary purpose is to produce steam or hot water under pressure for heating, power generation, or process applications.' },
    { id: '2', question: 'Which type of boiler has water inside the tubes?', options: ['Firetube boiler', 'Watertube boiler', 'Cast iron sectional boiler', 'Electric boiler'], correctIndex: 1, explanation: 'In a watertube boiler, water circulates inside the tubes while hot combustion gases pass over the outside of the tubes.' },
    { id: '3', question: 'What is the function of the steam drum in a watertube boiler?', options: ['To burn fuel', 'To separate steam from water and provide a reservoir', 'To preheat feedwater', 'To remove ash'], correctIndex: 1, explanation: 'The steam drum separates steam from the steam-water mixture rising from the generating tubes and provides a reservoir of saturated water for circulation.' },
  ],
};

export function ChapterContent({ children }: { children: React.ReactNode }) {
  const params = useParams();
  const slug = params.slug as string;
  const result = getChapter(slug);
  const voice = useVoice();
  const { progress, markComplete, saveQuizScore, setLastVisited } = useProgress();
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (slug) setLastVisited(slug);
  }, [slug, setLastVisited]);

  const getTextContent = () => {
    return contentRef.current?.textContent || '';
  };

  const handleQuizComplete = useCallback((score: number) => {
    saveQuizScore(slug, score);
    setQuizComplete(true);
  }, [slug, saveQuizScore]);

  if (!result) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-white mb-4">Chapter Not Found</h2>
        <p className="text-slate-400">The chapter &ldquo;{slug}&rdquo; doesn&apos;t exist yet.</p>
        <Link href="/" className="text-amber-400 hover:underline mt-4 inline-block">← Back to Home</Link>
      </div>
    );
  }

  const { chapter, module: mod } = result;
  const quizData = demoQuizzes[slug] || null;
  const isComplete = progress.completedChapters[slug];
  const hasPassedQuiz = (progress.quizScores[slug] || 0) >= 70;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6" ref={contentRef}>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400 mb-4 flex-wrap">
        <Link href="/" className="hover:text-amber-400">Home</Link>
        <span>/</span>
        <span className="text-slate-200">{chapter.number}</span>
        <span>/</span>
        <span className="text-slate-300 truncate">{chapter.title}</span>
      </nav>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded font-mono">{chapter.number}</span>
          <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-xs rounded">{mod.classLevel} Class</span>
          <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-xs rounded">{mod.id.toUpperCase()}</span>
          {(isComplete || hasPassedQuiz) && <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded">✓ Completed</span>}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">{chapter.title}</h1>

        {/* Learning Objectives */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 mb-4">
          <h3 className="text-sm font-semibold text-amber-400 mb-2">Learning Objectives</h3>
          <ul className="space-y-1">
            {chapter.learningObjectives.map((obj, i) => (
              <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                <span className="text-amber-400 mt-0.5">•</span>
                {obj}
              </li>
            ))}
          </ul>
        </div>

        {/* Voice Controls */}
        <div className="flex items-center gap-4 flex-wrap">
          <VoiceControls
            speaking={voice.speaking} paused={voice.paused}
            onSpeak={voice.speak} onStop={voice.stop}
            onPause={voice.pause} onResume={voice.resume}
            text={getTextContent()}
          />
          {chapter.hasQuiz && quizData && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowQuiz(!showQuiz)}
              className="px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg text-sm font-medium"
            >
              {showQuiz ? 'Hide Quiz' : '📝 Take Quiz'}
            </motion.button>
          )}
          <button
            onClick={() => markComplete(slug)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              isComplete
                ? 'bg-green-500/10 text-green-400 border border-green-500/30'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
            }`}
          >
            {isComplete ? '✓ Marked Complete' : '✓ Mark Complete'}
          </button>
        </div>
      </div>

      {/* Chapter Content */}
      <div className="prose prose-invert max-w-none
        prose-headings:text-white prose-headings:font-bold
        prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:border-b prose-h2:border-slate-700 prose-h2:pb-2
        prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-3
        prose-p:text-slate-300 prose-p:leading-relaxed
        prose-li:text-slate-300
        prose-strong:text-slate-100
        prose-code:text-amber-400 prose-code:bg-slate-800 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
        prose-pre:bg-slate-800 prose-pre:border prose-pre:border-slate-700
        prose-a:text-amber-400 prose-a:no-underline hover:prose-a:underline
        prose-blockquote:border-amber-500 prose-blockquote:bg-slate-800/50 prose-blockquote:text-slate-400
        [&_table]:w-full [&_table]:border-collapse
        [&_th]:bg-slate-800 [&_th]:text-slate-200 [&_th]:p-2 [&_th]:border [&_th]:border-slate-700
        [&_td]:p-2 [&_td]:border [&_td]:border-slate-700 [&_td]:text-slate-300
        [&_img]:rounded-lg [&_img]:border [&_img]:border-slate-700
      ">
        {children}
      </div>

      {/* Quiz Section */}
      <AnimatePresence>
        {showQuiz && quizData && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-8 overflow-hidden"
          >
            <Quiz
              questions={quizData}
              chapterSlug={slug}
              onComplete={handleQuizComplete}
              onSpeak={voice.speak}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation between chapters */}
      <div className="mt-12 flex justify-between items-center border-t border-slate-800 pt-6">
        <ChapterNavLink direction="prev" currentSlug={slug} />
        <ChapterNavLink direction="next" currentSlug={slug} />
      </div>
    </div>
  );
}

import { courseModules } from '@/data/course-structure';

function ChapterNavLink({ direction, currentSlug }: { direction: 'prev' | 'next'; currentSlug: string }) {
  // Find adjacent chapter
  const allChapters: { slug: string; moduleId: string }[] = [];
  for (const mod of courseModules) {
    allChapters.push(...mod.chapters.map(c => ({ slug: c.slug, moduleId: mod.id })));
  }
  const idx = allChapters.findIndex(c => c.slug === currentSlug);
  const target = direction === 'prev' ? allChapters[idx - 1] : allChapters[idx + 1];

  if (!target) return <div />;

  return (
    <Link
      href={`/learn/${target.slug}`}
      className={`flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors ${direction === 'next' ? 'ml-auto text-right' : ''}`}
    >
      {direction === 'prev' && '← Previous'}
      {direction === 'next' && 'Next →'}
    </Link>
  );
}
