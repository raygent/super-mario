'use client';

import { PipeData } from '@/lib/levels';

interface PipeProps {
  data: PipeData;
}

export default function Pipe({ data }: PipeProps) {
  const pipeH = data.height;
  return (
    <group position={[data.x, data.y + pipeH / 2, data.z]}>
      {/* Pipe body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.9, 0.9, pipeH, 12]} />
        <meshStandardMaterial color="#2d8c2d" />
      </mesh>
      {/* Pipe cap */}
      <mesh position={[0, pipeH / 2 + 0.15, 0]} castShadow>
        <cylinderGeometry args={[1.1, 1.1, 0.3, 12]} />
        <meshStandardMaterial color="#1f6e1f" />
      </mesh>
    </group>
  );
}
