import Link from 'next/link';
import { courseModules } from '@/data/course-structure';

export default function HomePage() {
  const fourthClass = courseModules.filter(m => m.classLevel === '4th');
  const thirdClass = courseModules.filter(m => m.classLevel === '3rd');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          ⚡ Power Engineering
          <span className="block text-amber-400 text-2xl sm:text-3xl mt-2">Learn Free</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
          Complete interactive learning platform for Canadian 3rd and 4th Class Power Engineering
          certification. Animated equipment diagrams, voice narration, quizzes, and detailed
          explanations — all free, forever.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="#4th-class" className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl">
            4th Class →
          </Link>
          <Link href="#3rd-class" className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl border border-slate-600">
            3rd Class →
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
        {[
          { value: '200+', label: 'Chapters' },
          { value: '6', label: 'Modules' },
          { value: '100%', label: 'Free' },
          { value: '∞', label: 'Quizzes' },
        ].map(s => (
          <div key={s.label} className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-amber-400">{s.value}</div>
            <div className="text-sm text-slate-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="grid sm:grid-cols-3 gap-4 mb-16">
        {[
          { icon: '🔊', title: 'Voice Narration', desc: 'Listen to every chapter with Web Speech API. Hands-free learning.' },
          { icon: '⚙️', title: 'Animated Diagrams', desc: 'Interactive equipment visuals — boilers, turbines, pumps, more.' },
          { icon: '📝', title: 'Practice Quizzes', desc: 'Test your knowledge with instant feedback and explanations.' },
        ].map(f => (
          <div key={f.title} className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-sm text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* 4th Class */}
      <section id="4th-class" className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-2">4th Class Power Engineering</h2>
        <p className="text-slate-400 mb-6">Entry-level certification. Covers fundamentals of power plant operation, safety, and equipment.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {fourthClass.map(mod => (
            <Link
              key={mod.id}
              href={`/learn/${mod.chapters[0].slug}`}
              className="bg-slate-800/50 hover:bg-slate-800/80 border border-slate-700 hover:border-amber-500/30 rounded-xl p-5 transition-all group"
            >
              <span className="text-xs text-slate-500 font-mono">{mod.id.toUpperCase()}</span>
              <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors mt-1">{mod.name}</h3>
              <p className="text-sm text-slate-500 mt-2">{mod.chapters.length} chapters</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {mod.chapters.slice(0, 5).map(ch => (
                  <span key={ch.slug} className="px-2 py-0.5 bg-slate-700/50 text-slate-400 text-xs rounded">{ch.title}</span>
                ))}
                {mod.chapters.length > 5 && (
                  <span className="px-2 py-0.5 text-slate-500 text-xs">+{mod.chapters.length - 5} more</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3rd Class */}
      <section id="3rd-class" className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-2">3rd Class Power Engineering</h2>
        <p className="text-slate-400 mb-6">Advanced certification. Deeper thermodynamics, equipment design, controls, and plant systems.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {thirdClass.map(mod => (
            <Link
              key={mod.id}
              href={`/learn/${mod.chapters[0].slug}`}
              className="bg-slate-800/50 hover:bg-slate-800/80 border border-slate-700 hover:border-amber-500/30 rounded-xl p-5 transition-all group"
            >
              <span className="text-xs text-slate-500 font-mono">{mod.id.toUpperCase()}</span>
              <h3 className="font-semibold text-white group-hover:text-amber-400 transition-colors mt-1">{mod.name}</h3>
              <p className="text-sm text-slate-500 mt-2">{mod.chapters.length} chapters</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {mod.chapters.slice(0, 5).map(ch => (
                  <span key={ch.slug} className="px-2 py-0.5 bg-slate-700/50 text-slate-400 text-xs rounded">{ch.title}</span>
                ))}
                {mod.chapters.length > 5 && (
                  <span className="px-2 py-0.5 text-slate-500 text-xs">+{mod.chapters.length - 5} more</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center border-t border-slate-800 pt-8">
        <p className="text-slate-500 text-sm">
          Built for the Power Engineering community. Education should be free for all.
        </p>
        <p className="text-slate-600 text-xs mt-1">
          Content originally from PanGlobal. Rebuilt as open educational resource.
        </p>
      </footer>
    </div>
  );
}
