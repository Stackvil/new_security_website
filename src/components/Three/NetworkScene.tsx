import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function NodeGrid() {
  const nodes = [];
  for (let x = -3; x <= 3; x += 1.5) {
    for (let z = -3; z <= 3; z += 1.5) {
      nodes.push(
        <mesh key={`${x}-${z}`} position={[x * 0.35, 0, z * 0.4]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#fbbf24"
            emissiveIntensity={0.8}
          />
        </mesh>
      );
    }
  }
  return <group>{nodes}</group>;
}

export function NetworkScene() {
  return (
    <div className="h-64 w-full overflow-hidden rounded-3xl border border-white/10 glass-panel">
      <Canvas camera={{ position: [1.8, 1.4, 2.4], fov: 42 }}>
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[2, 3, 2]}
          intensity={1.6}
          color="#fbbf24"
        />
        <Float floatIntensity={1.2} rotationIntensity={0.8}>
          <NodeGrid />
        </Float>
      </Canvas>
    </div>
  );
}


