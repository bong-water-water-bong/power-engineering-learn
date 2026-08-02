'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuizQuestion } from '@/lib/types';

interface QuizProps {
  questions: QuizQuestion[];
  chapterSlug: string;
  onComplete: (score: number) => void;
  onSpeak?: (text: string) => void;
}

export function Quiz({ questions, chapterSlug, onComplete, onSpeak }: QuizProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);

  const q = questions[currentQ];
  const isCorrect = selected === q.correctIndex;

  const selectOption = (idx: number) => {
    if (submitted) return;
    setSelected(idx);
    if (onSpeak) onSpeak(q.options[idx]);
  };

  const submitAnswer = () => {
    if (selected === null) return;
    setSubmitted(true);
    const newAnswers = [...answers];
    newAnswers[currentQ] = selected;
    setAnswers(newAnswers);

    if (onSpeak) {
      onSpeak(isCorrect ? 'Correct! ' + q.explanation : 'Incorrect. ' + q.explanation);
    }
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setSubmitted(false);
    } else {
      const score = Math.round((answers.filter((a, i) => a === questions[i].correctIndex).length / questions.length) * 100);
      onComplete(score);
      setShowResults(true);
    }
  };

  const correctCount = answers.filter((a, i) => a === questions[i].correctIndex).length;

  if (showResults) {
    const pct = Math.round((correctCount / questions.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800/80 rounded-xl p-6 border border-slate-700 text-center"
      >
        <div className="text-5xl mb-4">{pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚'}</div>
        <h3 className="text-xl font-bold text-white mb-2">Quiz Complete!</h3>
        <p className="text-3xl font-bold mb-2" style={{ color: pct >= 70 ? '#22c55e' : '#f59e0b' }}>
          {correctCount}/{questions.length} — {pct}%
        </p>
        <p className="text-slate-400 mb-4">
          {pct >= 80 ? 'Excellent! You\'ve mastered this material.'
            : pct >= 60 ? 'Good work! Review the explanations below to strengthen your knowledge.'
            : 'Keep studying! Review the chapter and try again.'}
        </p>
        <button
          onClick={() => {
            setShowResults(false);
            setCurrentQ(0);
            setSelected(null);
            setSubmitted(false);
            setAnswers(new Array(questions.length).fill(null));
          }}
          className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-lg"
        >
          Retry Quiz
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-slate-800/80 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-slate-400">Question {currentQ + 1} of {questions.length}</span>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${answers[i] !== null ? (answers[i] === questions[i].correctIndex ? 'bg-green-500' : 'bg-red-500') : i === currentQ ? 'bg-amber-400' : 'bg-slate-600'}`} />
          ))}
        </div>
      </div>

      <h4 className="text-lg font-semibold text-white mb-4">{q.question}</h4>

      <div className="space-y-2 mb-4">
        {q.options.map((opt, i) => {
          let btnStyle = 'bg-slate-700/50 hover:bg-slate-600/50 border-slate-600';
          if (submitted) {
            if (i === q.correctIndex) btnStyle = 'bg-green-900/50 border-green-500 text-green-300';
            else if (i === selected && !isCorrect) btnStyle = 'bg-red-900/50 border-red-500 text-red-300';
          } else if (i === selected) {
            btnStyle = 'bg-amber-900/30 border-amber-400';
          }
          return (
            <motion.button
              key={i}
              whileTap={{ scale: 0.98 }}
              onClick={() => selectOption(i)}
              disabled={submitted}
              className={`w-full text-left p-3 rounded-lg border transition-all ${btnStyle}`}
            >
              <span className="text-slate-400 mr-2">{String.fromCharCode(65 + i)}.</span>
              <span className="text-slate-200">{opt}</span>
              {submitted && i === q.correctIndex && <span className="ml-2">✓</span>}
              {submitted && i === selected && !isCorrect && <span className="ml-2">✗</span>}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className={`p-3 rounded-lg mb-4 text-sm ${isCorrect ? 'bg-green-900/30 border border-green-700' : 'bg-red-900/30 border border-red-700'}`}
          >
            <p className="font-semibold mb-1">{isCorrect ? '✓ Correct!' : '✗ Incorrect'}</p>
            <p className="text-slate-300">{q.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-3">
        {!submitted ? (
          <button
            onClick={submitAnswer}
            disabled={selected === null}
            className="px-6 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-30 text-black font-semibold rounded-lg"
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg"
          >
            {currentQ < questions.length - 1 ? 'Next Question →' : 'See Results'}
          </button>
        )}
        {onSpeak && (
          <button
            onClick={() => onSpeak(q.question)}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300"
            title="Read question aloud"
          >
            🔊
          </button>
        )}
      </div>
    </div>
  );
}
