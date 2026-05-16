'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraProps {
  target: React.MutableRefObject<THREE.Vector3>;
  facingAngle: React.MutableRefObject<number>;
}

export default function Camera({ target, facingAngle }: CameraProps) {
  const { camera } = useThree();
  const camPos = useRef(new THREE.Vector3(0, 5, 10));

  useFrame(() => {
    const t = target.current;
    const angle = facingAngle.current;

    // Offset camera behind Mario
    const behind = new THREE.Vector3(
      Math.sin(angle) * -12,
      6,
      Math.cos(angle) * -12
    );

    const desiredPos = new THREE.Vector3(
      t.x + behind.x,
      t.y + behind.y,
      t.z + behind.z
    );

    camPos.current.lerp(desiredPos, 0.08);
    camera.position.copy(camPos.current);
    camera.lookAt(t.x, t.y + 1, t.z);
  });

  return null;
}
