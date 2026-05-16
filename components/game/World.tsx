'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Cloud {
  x: number;
  y: number;
  z: number;
  scale: number;
}

const CLOUDS: Cloud[] = [
  { x: -20, y: 20, z: -30, scale: 3 },
  { x: 10, y: 25, z: -35, scale: 2.5 },
  { x: 40, y: 22, z: -32, scale: 4 },
  { x: 70, y: 24, z: -30, scale: 3 },
  { x: -5, y: 18, z: -28, scale: 2 },
  { x: 55, y: 26, z: -35, scale: 3.5 },
  { x: 85, y: 20, z: -30, scale: 2.8 },
];

function CloudMesh({ cloud }: { cloud: Cloud }) {
  const groupRef = useRef<THREE.Group>(null!);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.position.x += delta * 0.5;
    if (groupRef.current && groupRef.current.position.x > 120) {
      groupRef.current.position.x = -40;
    }
  });

  return (
    <group ref={groupRef} position={[cloud.x, cloud.y, cloud.z]} scale={cloud.scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="white" roughness={1} />
      </mesh>
      <mesh position={[-1.2, -0.2, 0]}>
        <sphereGeometry args={[0.7, 8, 8]} />
        <meshStandardMaterial color="white" roughness={1} />
      </mesh>
      <mesh position={[1.2, -0.2, 0]}>
        <sphereGeometry args={[0.8, 8, 8]} />
        <meshStandardMaterial color="white" roughness={1} />
      </mesh>
    </group>
  );
}

export default function World() {
  return (
    <>
      {CLOUDS.map((c, i) => (
        <CloudMesh key={i} cloud={c} />
      ))}
    </>
  );
}
