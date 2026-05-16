'use client';

import { useGameStore } from '@/hooks/useGameStore';

export default function GameOver() {
  const { gameState, restart, score, lives } = useGameStore();

  if (gameState === 'playing') return null;

  const isWin = gameState === 'win';

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-gray-900 border-2 border-yellow-400 rounded-2xl p-8 text-center max-w-sm mx-4 shadow-2xl">
        {isWin ? (
          <>
            <div className="text-5xl mb-2">🎉</div>
            <h1 className="text-3xl font-bold text-yellow-400 mb-2 font-mono">YOU WIN!</h1>
            <p className="text-white/80 mb-4">Congratulations! You collected all coins!</p>
          </>
        ) : (
          <>
            <div className="text-5xl mb-2">💀</div>
            <h1 className="text-3xl font-bold text-red-400 mb-2 font-mono">GAME OVER</h1>
            <p className="text-white/80 mb-4">Mario ran out of lives...</p>
          </>
        )}

        <div className="bg-black/50 rounded-lg p-3 mb-6 font-mono">
          <div className="text-yellow-400 text-sm">Final Score</div>
          <div className="text-white text-3xl font-bold">{score.toString().padStart(6, '0')}</div>
        </div>

        <button
          onClick={restart}
          className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 px-6 rounded-xl text-lg transition-all active:scale-95 cursor-pointer pointer-events-auto"
        >
          {isWin ? '🎮 Play Again' : '🔄 Try Again'}
        </button>
      </div>
    </div>
  );
}
