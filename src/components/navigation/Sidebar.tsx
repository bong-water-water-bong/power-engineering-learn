'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { courseModules } from '@/data/course-structure';
import { useProgress } from '@/hooks/useProgress';

export function Sidebar() {
  const pathname = usePathname();
  const { progress } = useProgress();
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

  const toggleModule = useCallback((id: string) => {
    setOpenModules(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <aside className="w-72 h-screen overflow-y-auto bg-slate-900 border-r border-slate-800 flex-shrink-0 hidden lg:block">
      <div className="p-4 border-b border-slate-800">
        <Link href="/" className="text-lg font-bold text-white hover:text-amber-400 transition-colors">
          ⚡ Power Eng
        </Link>
        <p className="text-xs text-slate-500 mt-1">3rd & 4th Class — Free Education</p>
      </div>

      <nav className="p-2">
        {/* 4th Class */}
        <div className="mb-2">
          <h3 className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">4th Class</h3>
          {courseModules.filter(m => m.classLevel === '4th').map(mod => (
            <ModuleSection
              key={mod.id}
              module={mod}
              isOpen={!!openModules[mod.id]}
              onToggle={() => toggleModule(mod.id)}
              currentPath={pathname}
              progress={progress}
            />
          ))}
        </div>

        {/* 3rd Class */}
        <div>
          <h3 className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">3rd Class</h3>
          {courseModules.filter(m => m.classLevel === '3rd').map(mod => (
            <ModuleSection
              key={mod.id}
              module={mod}
              isOpen={!!openModules[mod.id]}
              onToggle={() => toggleModule(mod.id)}
              currentPath={pathname}
              progress={progress}
            />
          ))}
        </div>
      </nav>
    </aside>
  );
}

function ModuleSection({ module, isOpen, onToggle, currentPath, progress }: {
  module: typeof courseModules[0];
  isOpen: boolean;
  onToggle: () => void;
  currentPath: string;
  progress: { completedChapters: Record<string, boolean> };
}) {
  const completedCount = module.chapters.filter(c => progress.completedChapters[c.slug]).length;
  const pct = module.chapters.length > 0 ? Math.round((completedCount / module.chapters.length) * 100) : 0;

  return (
    <div className="mb-1">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 rounded-lg transition-colors group"
      >
        <motion.span
          animate={{ rotate: isOpen ? 90 : 0 }}
          className="text-xs text-slate-500"
        >▶</motion.span>
        <span className="flex-1 text-left truncate">{module.id.toUpperCase()}</span>
        <span className="text-xs text-slate-500">{completedCount}/{module.chapters.length}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden ml-4"
          >
            {module.chapters.map(ch => {
              const href = `/learn/${ch.slug}`;
              const isActive = currentPath === href;
              const isDone = progress.completedChapters[ch.slug];
              return (
                <Link
                  key={ch.slug}
                  href={href}
                  className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    isActive
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isDone ? 'bg-green-400' : 'bg-slate-600'}`} />
                  <span className="truncate">{ch.title}</span>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Mobile navigation
export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed bottom-4 right-4 z-50 w-12 h-12 bg-amber-500 text-black rounded-full shadow-lg flex items-center justify-center text-xl"
      >
        {open ? '✕' : '☰'}
      </button>
      {open && (
        <div className="lg:hidden fixed inset-0 z-40 bg-slate-900/95 overflow-y-auto p-4">
          <button onClick={() => setOpen(false)} className="text-white text-2xl mb-4">✕</button>
          <Sidebar />
        </div>
      )}
    </>
  );
}
