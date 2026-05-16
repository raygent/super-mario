'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PlatformData } from '@/lib/levels';
import { aabbOverlap, getPenetration } from '@/lib/physics';
import { useGameStore } from '@/hooks/useGameStore';
import type { Keys } from '@/hooks/useKeys';

const GRAVITY = -25;
const MOVE_SPEED = 8;
const JUMP_FORCE = 12;
const MAX_JUMPS = 2;
export const MARIO_W = 0.5;
export const MARIO_H = 0.9;
export const MARIO_D = 0.5;

interface MarioProps {
  platforms: PlatformData[];
  onPositionChange: (pos: THREE.Vector3) => void;
  facingAngle: React.MutableRefObject<number>;
  keysRef: React.MutableRefObject<Keys>;
  onFallDeath: () => void;
  velocityY: React.MutableRefObject<number>;
  positionRef: React.MutableRefObject<THREE.Vector3>;
}

export default function Mario({ platforms, onPositionChange, facingAngle, keysRef, onFallDeath, velocityY, positionRef }: MarioProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  const jumpsLeft = useRef(MAX_JUMPS);
  const onGround = useRef(false);
  const bodyRef = useRef<THREE.Group>(null!);
  const walkTime = useRef(0);
  const { gameState } = useGameStore();
  const jumpHandled = useRef(false);

  useFrame((_, delta) => {
    if (gameState !== 'playing') return;
    const dt = Math.min(delta, 0.05);
    const keys = keysRef.current;

    // Jump
    if (keys.Space && !jumpHandled.current && jumpsLeft.current > 0) {
      velocity.current.y = JUMP_FORCE;
      jumpsLeft.current--;
      jumpHandled.current = true;
    }
    if (!keys.Space) jumpHandled.current = false;

    // Boost from goomba stomp (set from outside)
    if (velocityY.current !== velocity.current.y && velocityY.current > 0) {
      velocity.current.y = velocityY.current;
    }

    // Movement direction
    const moveLeft = keys.ArrowLeft || keys.KeyA;
    const moveRight = keys.ArrowRight || keys.KeyD;
    const moveForward = keys.ArrowUp || keys.KeyW;
    const moveBack = keys.ArrowDown || keys.KeyS;

    let moveX = 0;
    let moveZ = 0;
    if (moveLeft) moveX -= 1;
    if (moveRight) moveX += 1;
    if (moveForward) moveZ -= 1;
    if (moveBack) moveZ += 1;

    const moving = moveX !== 0 || moveZ !== 0;
    if (moving) {
      facingAngle.current = Math.atan2(moveX, moveZ);
      walkTime.current += dt * 8;
    }

    velocity.current.x = moveX * MOVE_SPEED;
    velocity.current.z = moveZ * MOVE_SPEED;

    // Gravity
    velocity.current.y += GRAVITY * dt;

    // Sync velocity Y for goomba stomp detection
    velocityY.current = velocity.current.y;

    const newPos = positionRef.current.clone().addScaledVector(velocity.current, dt);

    const marioAABB = {
      x: newPos.x, y: newPos.y, z: newPos.z,
      w: MARIO_W, h: MARIO_H, d: MARIO_D,
    };

    onGround.current = false;

    for (const plat of platforms) {
      const platAABB = {
        x: plat.x, y: plat.y, z: plat.z,
        w: plat.w, h: plat.h, d: plat.d,
      };

      if (!aabbOverlap(marioAABB, platAABB)) continue;

      const pen = getPenetration(marioAABB, platAABB);
      const minAxis = pen.y <= pen.x && pen.y <= pen.z ? 'y' :
                      pen.x <= pen.z ? 'x' : 'z';

      if (minAxis === 'y') {
        if (newPos.y > plat.y) {
          newPos.y = plat.y + plat.h + MARIO_H;
          velocity.current.y = 0;
          velocityY.current = 0;
          onGround.current = true;
          jumpsLeft.current = MAX_JUMPS;
        } else {
          newPos.y = plat.y - plat.h - MARIO_H;
          velocity.current.y = 0;
          velocityY.current = 0;
        }
      } else if (minAxis === 'x') {
        if (newPos.x > plat.x) {
          newPos.x = plat.x + plat.w + MARIO_W;
        } else {
          newPos.x = plat.x - plat.w - MARIO_W;
        }
        velocity.current.x = 0;
      } else {
        if (newPos.z > plat.z) {
          newPos.z = plat.z + plat.d + MARIO_D;
        } else {
          newPos.z = plat.z - plat.d - MARIO_D;
        }
        velocity.current.z = 0;
      }

      marioAABB.x = newPos.x;
      marioAABB.y = newPos.y;
      marioAABB.z = newPos.z;
    }

    positionRef.current.copy(newPos);

    // Fall death
    if (positionRef.current.y < -15) {
      positionRef.current.set(0, 2, 0);
      velocity.current.set(0, 0, 0);
      velocityY.current = 0;
      onFallDeath();
    }

    if (groupRef.current) {
      groupRef.current.position.copy(positionRef.current);
      groupRef.current.rotation.y = facingAngle.current;

      if (moving && onGround.current && bodyRef.current) {
        bodyRef.current.position.y = Math.sin(walkTime.current) * 0.07;
      } else if (bodyRef.current) {
        bodyRef.current.position.y = 0;
      }
    }

    onPositionChange(positionRef.current);
  });

  return (
    <group ref={groupRef} position={[0, 2, 0]}>
      <group ref={bodyRef}>
        {/* Body - red */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.8, 0.9, 0.6]} />
          <meshStandardMaterial color="#cc2200" />
        </mesh>
        {/* Head - skin */}
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[0.7, 0.6, 0.6]} />
          <meshStandardMaterial color="#f5c5a3" />
        </mesh>
        {/* Hat */}
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[0.75, 0.25, 0.65]} />
          <meshStandardMaterial color="#cc2200" />
        </mesh>
        {/* Hat brim */}
        <mesh position={[0, 1.08, 0]}>
          <boxGeometry args={[0.95, 0.1, 0.75]} />
          <meshStandardMaterial color="#cc2200" />
        </mesh>
        {/* Mustache */}
        <mesh position={[0, 0.58, 0.31]}>
          <boxGeometry args={[0.5, 0.1, 0.05]} />
          <meshStandardMaterial color="#4a2800" />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.15, 0.78, 0.31]}>
          <boxGeometry args={[0.12, 0.12, 0.05]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[0.15, 0.78, 0.31]}>
          <boxGeometry args={[0.12, 0.12, 0.05]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        {/* Overalls */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[0.82, 0.4, 0.62]} />
          <meshStandardMaterial color="#2255cc" />
        </mesh>
        {/* Feet */}
        <mesh position={[-0.2, -0.65, 0.05]}>
          <boxGeometry args={[0.3, 0.2, 0.5]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
        <mesh position={[0.2, -0.65, 0.05]}>
          <boxGeometry args={[0.3, 0.2, 0.5]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      </group>
    </group>
  );
}
