import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

const CLOUD_COLOR = "#d8dce8";
const CLOUD_POSITIONS: Array<[number, number, number]> = [
  [12, 14, 10],
  [-10, 16, 8],
  [5, 12, -15],
  [-14, 13, -8],
  [0, 18, 0],
];

export function Clouds() {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.02;
  });

  return (
    <group ref={groupRef}>
      {CLOUD_POSITIONS.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[2.5, 12, 10]} />
            <meshBasicMaterial color={CLOUD_COLOR} transparent opacity={0.85} />
          </mesh>
          <mesh position={[1.5, 0.2, 0.3]}>
            <sphereGeometry args={[1.8, 10, 8]} />
            <meshBasicMaterial color={CLOUD_COLOR} transparent opacity={0.85} />
          </mesh>
          <mesh position={[-1, -0.2, 0.5]}>
            <sphereGeometry args={[2, 10, 8]} />
            <meshBasicMaterial color={CLOUD_COLOR} transparent opacity={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
