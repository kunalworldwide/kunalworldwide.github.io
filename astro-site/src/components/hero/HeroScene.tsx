import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Group } from 'three';

const nodes: { position: [number, number, number]; radius: number; bronze?: boolean }[] = [
  { position: [0, 0, 0], radius: 0.65 },
  { position: [-1.35, 0.75, 0.15], radius: 0.4, bronze: true },
  { position: [1.25, 0.9, -0.15], radius: 0.38 },
  { position: [1.45, -0.85, 0.2], radius: 0.45, bronze: true },
  { position: [-1.25, -1.05, -0.1], radius: 0.35 },
  { position: [0.1, 1.75, -0.5], radius: 0.27, bronze: true },
  { position: [0.2, -1.75, -0.4], radius: 0.3 },
  { position: [0.1, 0.15, -1.65], radius: 0.28 },
];

const edges = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 7],
  [1, 2], [2, 3], [3, 4], [4, 1], [1, 5], [2, 5], [3, 6], [4, 6],
];

function NodeCluster({ paused }: { paused: boolean }) {
  const group = useRef<Group>(null!);
  const edgePoints = useMemo(() => new Float32Array(edges.flatMap(([a, b]) => [
    ...nodes[a].position,
    ...nodes[b].position,
  ])), []);

  useFrame((state, delta) => {
    if (paused || !group.current) return;
    group.current.rotation.y += delta * 0.1;
    group.current.rotation.x += (state.pointer.y * 0.15 - group.current.rotation.x) * 0.035;
    group.current.rotation.z += (state.pointer.x * 0.08 - group.current.rotation.z) * 0.035;
  });

  return (
    <group ref={group} rotation={[0.12, 0.35, -0.06]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edgePoints, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#8c5a2b" transparent opacity={0.42} />
      </lineSegments>
      {nodes.map((node, index) => (
        <mesh key={index} position={node.position}>
          <icosahedronGeometry args={[node.radius, 1]} />
          <meshStandardMaterial
            color={node.bronze ? '#d4a373' : '#5c6b3a'}
            roughness={0.85}
            metalness={0.05}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene({ reducedMotion }: { reducedMotion: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const paused = reducedMotion || !visible;

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={container}
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.8 }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 40 }}
        dpr={[1, 1.5]}
        frameloop={paused ? 'demand' : 'always'}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={<div className="h-full w-full rounded-full bg-bronze/10" />}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 4, 5]} intensity={2.1} color="#faedcd" />
        <directionalLight position={[-4, -2, 2]} intensity={0.9} color="#d4a373" />
        <NodeCluster paused={paused} />
      </Canvas>
    </motion.div>
  );
}
