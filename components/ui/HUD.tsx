'use client';

import { useGameStore } from '@/hooks/useGameStore';

export default function HUD() {
  const score = useGameStore((s) => s.score);
  const lives = useGameStore((s) => s.lives);
  const level = useGameStore((s) => s.level);
  const collectedCoins = useGameStore((s) => s.collectedCoins);

  return (
    <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
      <div className="flex justify-between items-start p-4">
        {/* Left: Score */}
        <div className="bg-black/70 text-white rounded-lg px-4 py-2 font-mono">
          <div className="text-xs text-yellow-400 uppercase tracking-widest">Score</div>
          <div className="text-2xl font-bold">{score.toString().padStart(6, '0')}</div>
        </div>

        {/* Center: Level */}
        <div className="bg-black/70 text-white rounded-lg px-4 py-2 font-mono text-center">
          <div className="text-xs text-green-400 uppercase tracking-widest">World</div>
          <div className="text-2xl font-bold">{level}-1</div>
        </div>

        {/* Right: Lives & Coins */}
        <div className="bg-black/70 text-white rounded-lg px-4 py-2 font-mono text-right">
          <div className="flex items-center gap-2 justify-end">
            <span className="text-red-400">♥</span>
            <span className="text-lg font-bold">× {lives}</span>
          </div>
          <div className="flex items-center gap-2 justify-end mt-1">
            <span className="text-yellow-400">●</span>
            <span className="text-sm">{collectedCoins.size} coins</span>
          </div>
        </div>
      </div>

      {/* Controls hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <div className="bg-black/50 text-white/80 rounded-lg px-4 py-2 text-xs font-mono text-center">
          WASD / Arrow Keys to move &nbsp;|&nbsp; SPACE to jump (double jump!)
        </div>
      </div>
    </div>
  );
}
