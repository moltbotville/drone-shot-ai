import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { useMemo } from 'react';

function Drone({ position }) {
  return (
    <group position={position}>
      {/* Drone body */}
      <mesh>
        <boxGeometry args={[0.5, 0.1, 0.3]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      {/* Arms */}
      <mesh position={[0.4, 0, 0.4]}>
        <sphereGeometry args={[0.1]} />
        <meshStandardMaterial color="#e94560" />
      </mesh>
      <mesh position={[-0.4, 0, 0.4]}>
        <sphereGeometry args={[0.1]} />
        <meshStandardMaterial color="#e94560" />
      </mesh>
      <mesh position={[0.4, 0, -0.4]}>
        <sphereGeometry args={[0.1]} />
        <meshStandardMaterial color="#e94560" />
      </mesh>
      <mesh position={[-0.4, 0, -0.4]}>
        <sphereGeometry args={[0.1]} />
        <meshStandardMaterial color="#e94560" />
      </mesh>
      {/* Propellers */}
      {[0.4, -0.4].map((x, i) => (
        [0.4, -0.4].map((z, j) => (
          <mesh key={`${x}-${z}`} position={[x, 0.1, z]} rotation={[0, Math.PI/4 * (i+j), 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.02]} />
            <meshStandardMaterial color="#00fff5" transparent opacity={0.5} />
          </mesh>
        ))
      ))}
      {/* Camera */}
      <mesh position={[0, -0.15, 0.2]}>
        <sphereGeometry args={[0.08]} />
        <meshStandardMaterial color="#16213e" />
      </mesh>
    </group>
  );
}

function Path({ waypoints }) {
  if (!waypoints || waypoints.length === 0) return null;
  
  const points = useMemo(() => 
    waypoints.map(p => [p.x, p.y, p.z]),
    [waypoints]
  );
  
  return (
    <line>
      <bufferGeometry>
        <float32BufferAttribute 
          attach="attributes-position" 
          count={points.length} 
          array={new Float32Array(points.flat())} 
          itemSize={3} 
        />
      </bufferGeometry>
      <lineBasicMaterial color="#00fff5" linewidth={2} />
    </line>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[500, 500, 50, 50]} />
      <meshStandardMaterial 
        color="#1a1a2e" 
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}

function Subject() {
  return (
    <group position={[0, 0, 0]}>
      {/* Castle/tower */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[2, 3, 8, 8]} />
        <meshStandardMaterial color="#e94560" />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 7, 0]}>
        <coneGeometry args={[3, 3, 8]} />
        <meshStandardMaterial color="#00fff5" />
      </mesh>
    </group>
  );
}

export default function DroneViewer({ shot }) {
  return (
    <div className="viewer">
      <Canvas>
        <PerspectiveCamera makeDefault position={[50, 50, 50]} />
        <OrbitControls />
        <ambientLight intensity={0.5} />
        <pointLight position={[100, 100, 100]} />
        
        <Drone position={[0, 10, 0]} />
        <Path waypoints={shot?.waypoints} />
        <Ground />
        <Subject />
        
        <gridHelper args={[500, 50, '#16213e', '#0f3460']} />
      </Canvas>
      
      {shot && (
        <div className="shot-info">
          <h3>📍 {shot.prompt}</h3>
          <p>Waypoints: {shot.waypoints?.length || 0}</p>
          <p>Altitude: {shot.metadata?.altitude}m</p>
          <p>Speed: {shot.metadata?.speed} m/s</p>
        </div>
      )}
    </div>
  );
}
