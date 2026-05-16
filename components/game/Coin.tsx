'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CoinData } from '@/lib/levels';
import { useGameStore } from '@/hooks/useGameStore';
import { distance3D } from '@/lib/physics';

interface CoinProps {
  data: CoinData;
  marioPos: React.MutableRefObject<THREE.Vector3>;
}

export default function Coin({ data, marioPos }: CoinProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const collected = useGameStore((s) => s.collectedCoins.has(data.id));
  const collectCoin = useGameStore((s) => s.collectCoin);
  const gameState = useGameStore((s) => s.gameState);
  const timeRef = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    if (collected || gameState !== 'playing') return;
    timeRef.current += delta * 2.5;

    if (meshRef.current) {
      meshRef.current.rotation.y = timeRef.current;
      meshRef.current.position.y = data.y + Math.sin(timeRef.current) * 0.2;

      // Collection check
      const d = distance3D(marioPos.current.x, marioPos.current.y, marioPos.current.z,
                            data.x, data.y, data.z);
      if (d < 1.5) {
        collectCoin(data.id);
      }
    }
  });

  if (collected) return null;

  return (
    <mesh ref={meshRef} position={[data.x, data.y, data.z]} castShadow>
      <sphereGeometry args={[0.3, 8, 8]} />
      <meshStandardMaterial color="#ffd700" emissive="#ffa500" emissiveIntensity={0.3} metalness={0.8} roughness={0.2} />
    </mesh>
  );
}
