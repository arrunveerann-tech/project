/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Undo2, Trophy, Users, History as HistoryIcon } from 'lucide-react';

type BallEvent = {
  type: 'normal' | 'wide' | 'noball' | 'wicket';
  runs: number;
  isExtra: boolean;
  isWicket: boolean;
  isLegalBall: boolean;
};

export default function App() {
  const [score, setScore] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [history, setHistory] = useState<BallEvent[]>([]);

  const totalOvers = Math.floor(balls / 6);
  const remainingBalls = balls % 6;

  const addBall = useCallback((event: BallEvent) => {
    setScore((prev) => prev + event.runs + (event.isExtra ? 1 : 0));
    if (event.isWicket) setWickets((prev) => prev + 1);
    if (event.isLegalBall) setBalls((prev) => prev + 1);
    setHistory((prev) => [...prev, event]);
  }, []);

  const undoLastBall = useCallback(() => {
    if (history.length === 0) return;

    const lastEvent = history[history.length - 1];
    setScore((prev) => prev - lastEvent.runs - (lastEvent.isExtra ? 1 : 0));
    if (lastEvent.isWicket) setWickets((prev) => prev - 1);
    if (lastEvent.isLegalBall) setBalls((prev) => prev - 1);
    setHistory((prev) => prev.slice(0, -1));
  }, [history]);

  const resetMatch = useCallback(() => {
    if (window.confirm('Are you sure you want to reset the match?')) {
      setScore(0);
      setWickets(0);
      setBalls(0);
      setHistory([]);
    }
  }, []);

  const handleRun = (runs: number) => {
    addBall({ type: 'normal', runs, isExtra: false, isWicket: false, isLegalBall: true });
  };

  const handleWicket = () => {
    addBall({ type: 'wicket', runs: 0, isExtra: false, isWicket: true, isLegalBall: true });
  };

  const handleExtra = (type: 'wide' | 'noball') => {
    addBall({ type, runs: 0, isExtra: true, isWicket: false, isLegalBall: false });
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-md flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 p-2 rounded-lg text-white">
            <Trophy size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Cricket Scorer</h1>
        </div>
        <button 
          onClick={resetMatch}
          className="p-2 text-neutral-500 hover:text-red-600 transition-colors"
          title="Reset Match"
        >
          <RotateCcw size={20} />
        </button>
      </header>

      {/* Scoreboard Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-neutral-200/50 border border-neutral-100 p-8 mb-6 overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Users size={120} />
        </div>
        
        <div className="relative z-10">
          <div className="flex flex-col items-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-neutral-400 mb-1">Total Score</span>
            <div className="flex items-baseline gap-2">
              <span className="text-7xl font-black tracking-tighter text-emerald-600">{score}</span>
              <span className="text-4xl font-light text-neutral-300">/</span>
              <span className="text-5xl font-bold text-neutral-800">{wickets}</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-neutral-50 pt-6">
            <div className="text-center">
              <span className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-1">Overs</span>
              <span className="text-2xl font-bold text-neutral-700">{totalOvers}.{remainingBalls}</span>
            </div>
            <div className="text-center">
              <span className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-1">Run Rate</span>
              <span className="text-2xl font-bold text-neutral-700">
                {balls > 0 ? ((score / balls) * 6).toFixed(2) : '0.00'}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="w-full max-w-md space-y-4">
        {/* Run Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {[0, 1, 2, 3, 4, 6].map((run) => (
            <button
              key={run}
              onClick={() => handleRun(run)}
              className="h-14 bg-white border border-neutral-200 rounded-2xl font-bold text-lg hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-all active:scale-95 shadow-sm"
            >
              {run}
            </button>
          ))}
          <button
            onClick={undoLastBall}
            disabled={history.length === 0}
            className="h-14 bg-neutral-100 text-neutral-600 rounded-2xl flex items-center justify-center hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <Undo2 size={24} />
          </button>
          <button
            onClick={handleWicket}
            className="h-14 bg-red-500 text-white rounded-2xl font-bold hover:bg-red-600 transition-all active:scale-95 shadow-md shadow-red-200"
          >
            W
          </button>
        </div>

        {/* Extra Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleExtra('wide')}
            className="h-14 bg-amber-50 border border-amber-200 text-amber-700 rounded-2xl font-semibold hover:bg-amber-100 transition-all active:scale-95"
          >
            Wide (+1)
          </button>
          <button
            onClick={() => handleExtra('noball')}
            className="h-14 bg-blue-50 border border-blue-200 text-blue-700 rounded-2xl font-semibold hover:bg-blue-100 transition-all active:scale-95"
          >
            No Ball (+1)
          </button>
        </div>
      </div>

      {/* Recent History */}
      <div className="w-full max-w-md mt-8">
        <div className="flex items-center gap-2 mb-4 text-neutral-400">
          <HistoryIcon size={16} />
          <h2 className="text-xs font-bold uppercase tracking-widest">Recent Balls</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
          <AnimatePresence initial={false}>
            {history.slice(-10).reverse().map((event, idx) => (
              <motion.div
                key={history.length - idx}
                initial={{ opacity: 0, scale: 0.8, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                  event.type === 'wicket' ? 'bg-red-500 text-white border-red-600' :
                  event.type === 'wide' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                  event.type === 'noball' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                  'bg-white text-neutral-700 border-neutral-200'
                }`}
              >
                {event.type === 'wicket' ? 'W' : 
                 event.type === 'wide' ? 'WD' :
                 event.type === 'noball' ? 'NB' :
                 event.runs}
              </motion.div>
            ))}
          </AnimatePresence>
          {history.length === 0 && (
            <p className="text-neutral-300 text-sm italic">No balls bowled yet</p>
          )}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
