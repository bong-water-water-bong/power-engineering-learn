'use client';

import { motion } from 'framer-motion';

interface VoiceControlsProps {
  speaking: boolean;
  paused: boolean;
  onSpeak: (text: string) => void;
  onStop: () => void;
  onPause: () => void;
  onResume: () => void;
  text: string;
}

export function VoiceControls({ speaking, paused, onSpeak, onStop, onPause, onResume, text }: VoiceControlsProps) {
  return (
    <div className="flex items-center gap-2">
      {!speaking ? (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onSpeak(text)}
          className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg text-sm font-medium transition-colors"
        >
          🔊 Read Aloud
        </motion.button>
      ) : (
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={paused ? onResume : onPause}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm"
          >
            {paused ? '▶ Resume' : '⏸ Pause'}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onStop}
            className="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg text-sm"
          >
            ⏹ Stop
          </motion.button>
        </div>
      )}
      {speaking && !paused && (
        <motion.div className="flex gap-0.5 items-end h-5">
          {[0, 1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              className="w-1 bg-amber-400 rounded"
              animate={{ height: [4, 12 + i * 3, 4] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
