'use client';

import { useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import * as THREE from 'three';
import { LEVEL_1 } from '@/lib/levels';
import { useGameStore } from '@/hooks/useGameStore';
import { useKeys } from '@/hooks/useKeys';
import Mario from './Mario';
import Platform from './Platform';
import Pipe from './Pipe';
import Coin from './Coin';
import Goomba from './Goomba';
import World from './World';
import Camera from './Camera';

// Build collision boxes including pipes
function buildColliders() {
  const colliders = [...LEVEL_1.platforms];
  for (const pipe of LEVEL_1.pipes) {
    const pipeH = pipe.height;
    colliders.push({
      id: `pipe_col_${pipe.id}`,
      x: pipe.x,
      y: pipe.y + pipeH / 2,
      z: pipe.z,
      w: 1.0,
      h: pipeH / 2 + 0.15,
      d: 1.0,
      color: '#2d8c2d',
    });
  }
  return colliders;
}

const ALL_COLLIDERS = buildColliders();

function SceneContents() {
  const marioPos = useRef(new THREE.Vector3(0, 2, 0));
  const marioVelY = useRef(0);
  const facingAngle = useRef(0);
  const keysRef = useKeys();
  const { loseLife, gameState, setGameState, collectedCoins } = useGameStore();

  const handlePositionChange = useCallback((pos: THREE.Vector3) => {
    marioPos.current.copy(pos);
  }, []);

  const handleFallDeath = useCallback(() => {
    loseLife();
  }, [loseLife]);

  const handleGoombaHit = useCallback(() => {
    loseLife();
  }, [loseLife]);

  // Win: all coins collected
  if (gameState === 'playing' && collectedCoins.size >= LEVEL_1.coins.length) {
    setGameState('win');
  }

  return (
    <>
      {/* Sky + fog */}
      <color attach="background" args={['#87ceeb']} />
      <fog attach="fog" args={['#c9eaf5', 40, 220]} />

      {/* Lighting */}
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[50, 80, 20]}
        intensity={1.3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={300}
        shadow-camera-left={-120}
        shadow-camera-right={120}
        shadow-camera-top={100}
        shadow-camera-bottom={-50}
      />

      {/* Clouds & scenery */}
      <World />

      {/* Platforms */}
      {LEVEL_1.platforms.map((p) => (
        <Platform key={p.id} data={p} />
      ))}

      {/* Pipes */}
      {LEVEL_1.pipes.map((p) => (
        <Pipe key={p.id} data={p} />
      ))}

      {/* Coins */}
      {LEVEL_1.coins.map((c) => (
        <Coin key={c.id} data={c} marioPos={marioPos} />
      ))}

      {/* Goal flag */}
      <GoalFlag x={LEVEL_1.goalX} z={LEVEL_1.goalZ} />

      {/* Goombas */}
      {LEVEL_1.goombas.map((g) => (
        <Goomba
          key={g.id}
          data={g}
          marioPos={marioPos}
          marioVelY={marioVelY}
          onHitMario={handleGoombaHit}
        />
      ))}

      {/* Mario */}
      <Mario
        platforms={ALL_COLLIDERS}
        onPositionChange={handlePositionChange}
        facingAngle={facingAngle}
        keysRef={keysRef}
        onFallDeath={handleFallDeath}
        velocityY={marioVelY}
        positionRef={marioPos}
      />

      {/* Follow Camera */}
      <Camera target={marioPos} facingAngle={facingAngle} />
    </>
  );
}

export default function Game() {
  return (
    <Canvas
      shadows
      camera={{ fov: 70, near: 0.1, far: 500, position: [0, 5, 12] }}
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <SceneContents />
      </Suspense>
    </Canvas>
  );
}

function GoalFlag({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 10, 8]} />
        <meshStandardMaterial color="#aaaaaa" metalness={0.8} />
      </mesh>
      <mesh position={[0.55, 9, 0]}>
        <boxGeometry args={[1, 0.7, 0.05]} />
        <meshStandardMaterial color="#ff0000" />
      </mesh>
    </group>
  );
}
