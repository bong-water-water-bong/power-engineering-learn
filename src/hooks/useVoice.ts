'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

interface VoiceState {
  speaking: boolean;
  paused: boolean;
  supported: boolean;
  voices: SpeechSynthesisVoice[];
}

export function useVoice() {
  const [state, setState] = useState<VoiceState>({
    speaking: false,
    paused: false,
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
    voices: [],
  });
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const queueRef = useRef<string[]>([]);
  const rateRef = useRef(0.9);

  useEffect(() => {
    if (!state.supported) return;
    const loadVoices = () => setState(s => ({ ...s, voices: speechSynthesis.getVoices() }));
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
    return () => { speechSynthesis.onvoiceschanged = null; };
  }, [state.supported]);

  const getBestVoice = useCallback(() => {
    const voices = speechSynthesis.getVoices();
    // Prefer a good English voice
    const preferred = voices.find(v => v.name.includes('Google') && v.lang.startsWith('en'))
      || voices.find(v => v.lang.startsWith('en-US'))
      || voices.find(v => v.lang.startsWith('en'));
    return preferred || voices[0];
  }, []);

  const speak = useCallback((text: string) => {
    if (!state.supported) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = getBestVoice();
    utterance.rate = rateRef.current;
    utterance.pitch = 1;
    utterance.onstart = () => setState(s => ({ ...s, speaking: true, paused: false }));
    utterance.onend = () => setState(s => ({ ...s, speaking: false, paused: false }));
    utterance.onerror = () => setState(s => ({ ...s, speaking: false }));
    utteranceRef.current = utterance;
    speechSynthesis.speak(utterance);
  }, [state.supported, getBestVoice]);

  const stop = useCallback(() => {
    speechSynthesis.cancel();
    setState(s => ({ ...s, speaking: false, paused: false }));
  }, []);

  const pause = useCallback(() => {
    speechSynthesis.pause();
    setState(s => ({ ...s, paused: true }));
  }, []);

  const resume = useCallback(() => {
    speechSynthesis.resume();
    setState(s => ({ ...s, paused: false }));
  }, []);

  const setRate = useCallback((rate: number) => {
    rateRef.current = rate;
  }, []);

  return { ...state, speak, stop, pause, resume, setRate };
}
