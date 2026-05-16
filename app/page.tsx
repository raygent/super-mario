'use client';

import dynamic from 'next/dynamic';
import HUD from '@/components/ui/HUD';
import GameOver from '@/components/ui/GameOver';

const Game = dynamic(() => import('@/components/game/Game'), { ssr: false });

export default function HomePage() {
  return (
    <main className="w-screen h-screen bg-black overflow-hidden relative">
      <Game />
      <HUD />
      <GameOver />
    </main>
  );
}
