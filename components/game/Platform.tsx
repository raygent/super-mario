'use client';

import { PlatformData } from '@/lib/levels';

interface PlatformProps {
  data: PlatformData;
}

export default function Platform({ data }: PlatformProps) {
  return (
    <mesh position={[data.x, data.y, data.z]} receiveShadow castShadow>
      <boxGeometry args={[data.w * 2, data.h * 2, data.d * 2]} />
      <meshStandardMaterial color={data.color || '#c8a96e'} />
    </mesh>
  );
}
