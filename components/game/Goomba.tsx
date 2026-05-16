'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GoombaData } from '@/lib/levels';
import { useGameStore } from '@/hooks/useGameStore';
import { aabbOverlap } from '@/lib/physics';

export const GOOMBA_W = 0.55;
export const GOOMBA_H = 0.55;
export const GOOMBA_D = 0.55;
const MARIO_W = 0.5;
const MARIO_H = 0.9;
const MARIO_D = 0.5;
const GOOMBA_SPEED = 2.5;

interface GoombaProps {
  data: GoombaData;
  marioPos: React.MutableRefObject<THREE.Vector3>;
  marioVelY: React.MutableRefObject<number>;
  onHitMario: () => void;
}

export default function Goomba({ data, marioPos, marioVelY, onHitMario }: GoombaProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const defeated = useGameStore((s) => s.defeatedGoombas.has(data.id));
  const defeatGoomba = useGameStore((s) => s.defeatGoomba);
  const gameState = useGameStore((s) => s.gameState);
  const pos = useRef(new THREE.Vector3(data.x, data.y, data.z));
  const direction = useRef(1);
  const hitMarioCooldown = useRef(0);
  const walkTime = useRef(0);

  useFrame((_, delta) => {
    if (defeated || gameState !== 'playing') return;
    const dt = Math.min(delta, 0.05);
    hitMarioCooldown.current = Math.max(0, hitMarioCooldown.current - dt);
    walkTime.current += dt * 4;

    // Patrol
    if (data.axis === 'x') {
      pos.current.x += direction.current * GOOMBA_SPEED * dt;
      if (pos.current.x > data.patrolMax) { pos.current.x = data.patrolMax; direction.current = -1; }
      if (pos.current.x < data.patrolMin) { pos.current.x = data.patrolMin; direction.current = 1; }
    } else {
      pos.current.z += direction.current * GOOMBA_SPEED * dt;
      if (pos.current.z > data.patrolMax) { pos.current.z = data.patrolMax; direction.current = -1; }
      if (pos.current.z < data.patrolMin) { pos.current.z = data.patrolMin; direction.current = 1; }
    }

    // Mario collision
    const mario = marioPos.current;
    const marioAABB = { x: mario.x, y: mario.y, z: mario.z, w: MARIO_W, h: MARIO_H, d: MARIO_D };
    const goombaAABB = { x: pos.current.x, y: pos.current.y, z: pos.current.z, w: GOOMBA_W, h: GOOMBA_H, d: GOOMBA_D };

    if (aabbOverlap(marioAABB, goombaAABB)) {
      const marioBotY = mario.y - MARIO_H;
      const goombaTopY = pos.current.y + GOOMBA_H;
      const stomp = marioVelY.current < -1 && marioBotY >= goombaTopY - 0.5;

      if (stomp) {
        defeatGoomba(data.id);
        marioVelY.current = 9; // bounce
      } else if (hitMarioCooldown.current <= 0) {
        onHitMario();
        hitMarioCooldown.current = 1.5;
      }
    }

    if (groupRef.current) {
      groupRef.current.position.copy(pos.current);
      groupRef.current.rotation.y = direction.current > 0 ? 0 : Math.PI;
      // Walk bob
      groupRef.current.position.y = pos.current.y + Math.abs(Math.sin(walkTime.current)) * 0.1;
    }
  });

  if (defeated) {
    return (
      <mesh position={[data.x, data.y - 0.4, data.z]}>
        <boxGeometry args={[GOOMBA_W * 2, 0.2, GOOMBA_D * 2]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>
    );
  }

  return (
    <group ref={groupRef} position={[data.x, data.y, data.z]}>
      {/* Body */}
      <mesh>
        <boxGeometry args={[GOOMBA_W * 2, GOOMBA_H * 1.8, GOOMBA_D * 2]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.2, 0.25, 0.57]}>
        <sphereGeometry args={[0.12, 6, 6]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[0.2, 0.25, 0.57]}>
        <sphereGeometry args={[0.12, 6, 6]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[-0.2, 0.25, 0.66]}>
        <sphereGeometry args={[0.07, 6, 6]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <mesh position={[0.2, 0.25, 0.66]}>
        <sphereGeometry args={[0.07, 6, 6]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      {/* Feet */}
      <mesh position={[-0.25, -0.55, 0.1]}>
        <boxGeometry args={[0.3, 0.15, 0.5]} />
        <meshStandardMaterial color="#3d1f00" />
      </mesh>
      <mesh position={[0.25, -0.55, 0.1]}>
        <boxGeometry args={[0.3, 0.15, 0.5]} />
        <meshStandardMaterial color="#3d1f00" />
      </mesh>
    </group>
  );
}
