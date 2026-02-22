import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Grass } from "./Grass";
import { Houses } from "./Houses";
import { Trees } from "./Trees";

const WALL_COLOR = "#8b7355";
const TOWER_COLOR = "#6b5344";
const ROOF_COLOR = "#4a3728";
const GROUND_COLOR = "#3d5c2e";
const STONE_DARK = "#5c4a3a";
const GATE_COLOR = "#3d2e1f";
const WINDOW_DARK = "#1a1510";
const FLAG_COLOR = "#8b0000";

function Battlement({
  position,
  length,
  thickness,
  rotationY = 0,
}: {
  position: [number, number, number];
  length: number;
  thickness: number;
  rotationY?: number;
}) {
  const merlonW = 0.35;
  const gap = 0.25;
  const n = Math.max(1, Math.floor(length / (merlonW + gap)));
  const totalW = n * (merlonW + gap) - gap;
  const offset = (length - totalW) / 2;
  return (
    <group position={position} rotation={[0, (rotationY * Math.PI) / 180, 0]}>
      {Array.from({ length: n }).map((_, i) => (
        <mesh
          key={i}
          position={[offset + i * (merlonW + gap) - length / 2 + merlonW / 2 + gap / 2, 0.25, 0]}
          castShadow
        >
          <boxGeometry args={[merlonW, 0.5, thickness + 0.1]} />
          <meshStandardMaterial color={WALL_COLOR} />
        </mesh>
      ))}
    </group>
  );
}

export function Castle() {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color={GROUND_COLOR} />
      </mesh>

      {/* Grass */}
      <Grass />

      {/* Woods / Trees */}
      <Trees />

      {/* Village houses */}
      <Houses />

      {/* Central keep base */}
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[6, 3, 6]} />
        <meshStandardMaterial color={WALL_COLOR} />
      </mesh>

      {/* Keep windows (front and sides) */}
      {[
        [0, 1.8, 3.01],
        [-2.2, 1.8, 3.01],
        [2.2, 1.8, 3.01],
        [3.01, 1.8, 0],
        [-3.01, 1.8, 0],
      ].map((pos, i) => (
        <mesh key={`win-${i}`} position={pos as [number, number, number]}>
          <planeGeometry args={[0.8, 1.2]} />
          <meshStandardMaterial color={WINDOW_DARK} />
        </mesh>
      ))}

      {/* Central keep top with battlements */}
      <mesh position={[0, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[5, 2, 5]} />
        <meshStandardMaterial color={TOWER_COLOR} />
      </mesh>
      <Battlement position={[0, 5, 2.5]} length={5} thickness={0.3} />
      <Battlement position={[0, 5, -2.5]} length={5} thickness={0.3} />
      <Battlement position={[2.5, 5, 0]} length={5} thickness={0.3} rotationY={90} />
      <Battlement position={[-2.5, 5, 0]} length={5} thickness={0.3} rotationY={90} />

      {/* Roof on keep */}
      <mesh position={[0, 6, 0]} castShadow>
        <coneGeometry args={[3.5, 1.5, 4]} />
        <meshStandardMaterial color={ROOF_COLOR} />
      </mesh>

      {/* Flag on keep */}
      <group position={[0, 7.2, 0]}>
        <mesh position={[0, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
          <meshStandardMaterial color={STONE_DARK} />
        </mesh>
        <mesh position={[0.35, 0.8, 0]}>
          <planeGeometry args={[0.6, 0.4]} />
          <meshStandardMaterial color={FLAG_COLOR} />
        </mesh>
      </group>

      {/* Corner towers with battlements */}
      {([-4, 4] as const).flatMap((x) =>
        ([-4, 4] as const).map((z) => (
          <group key={`tower-${x}-${z}`}>
            <mesh position={[x, 2, z]} castShadow receiveShadow>
              <boxGeometry args={[2, 4, 2]} />
              <meshStandardMaterial color={TOWER_COLOR} />
            </mesh>
            <mesh position={[x, 2.5, z]} castShadow>
              <boxGeometry args={[0.4, 0.4, 0.1]} />
              <meshStandardMaterial color={WINDOW_DARK} />
            </mesh>
            <mesh position={[x, 5, z]} castShadow>
              <coneGeometry args={[1.4, 1.2, 6]} />
              <meshStandardMaterial color={ROOF_COLOR} />
            </mesh>
            <Battlement position={[x, 4, z + 1]} length={2} thickness={0.2} />
            <Battlement position={[x, 4, z - 1]} length={2} thickness={0.2} />
          </group>
        ))
      )}

      {/* Wall segments with battlements */}
      {[
        { x: -6, z: 0, w: 2, d: 6 },
        { x: 6, z: 0, w: 2, d: 6 },
        { x: 0, z: -6, w: 6, d: 2 },
        { x: 0, z: 6, w: 6, d: 2 },
      ].map(({ x, z, w, d }, i) => (
        <group key={`wall-${i}`}>
          <mesh position={[x, 1, z]} castShadow receiveShadow>
            <boxGeometry args={[w, 2, d]} />
            <meshStandardMaterial color={WALL_COLOR} />
          </mesh>
          <Battlement position={[x, 2, z]} length={Math.max(w, d)} thickness={Math.min(w, d)} rotationY={w < d ? 90 : 0} />
        </group>
      ))}

      {/* Gate (front wall opening with arch) */}
      <group position={[0, 1.5, 6]}>
        <mesh position={[-1.2, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.8, 2, 0.3]} />
          <meshStandardMaterial color={WALL_COLOR} />
        </mesh>
        <mesh position={[1.2, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.8, 2, 0.3]} />
          <meshStandardMaterial color={WALL_COLOR} />
        </mesh>
        <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.4, 0.3]} />
          <meshStandardMaterial color={WALL_COLOR} />
        </mesh>
        <mesh position={[0, 0, 0.01]} receiveShadow>
          <planeGeometry args={[1.4, 1.8]} />
          <meshStandardMaterial color={GATE_COLOR} />
        </mesh>
      </group>

      {/* Inner courtyard: barracks */}
      <group position={[-2.5, 0, -2]}>
        <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 1.4, 1.8]} />
          <meshStandardMaterial color={WALL_COLOR} />
        </mesh>
        <mesh position={[0, 1.6, 0]} castShadow>
          <boxGeometry args={[2.4, 0.4, 2]} />
          <meshStandardMaterial color={ROOF_COLOR} />
        </mesh>
        <mesh position={[0.6, 1, 0.91]}><planeGeometry args={[0.4, 0.5]} /><meshStandardMaterial color={WINDOW_DARK} /></mesh>
      </group>

      {/* Inner courtyard: chapel / small tower */}
      <group position={[2.5, 0, -2.5]}>
        <mesh position={[0, 1, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 2, 1.4]} />
          <meshStandardMaterial color={TOWER_COLOR} />
        </mesh>
        <mesh position={[0, 2.4, 0]} castShadow>
          <coneGeometry args={[1, 0.8, 6]} />
          <meshStandardMaterial color={ROOF_COLOR} />
        </mesh>
        <mesh position={[0, 1.2, 0.71]}><planeGeometry args={[0.35, 0.5]} /><meshStandardMaterial color={WINDOW_DARK} /></mesh>
      </group>

      {/* Outer guard tower (south-east) */}
      <group position={[9, 0, 8]}>
        <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.8, 3, 1.8]} />
          <meshStandardMaterial color={TOWER_COLOR} />
        </mesh>
        <mesh position={[0, 2.8, 0]} castShadow>
          <coneGeometry args={[1.1, 0.9, 6]} />
          <meshStandardMaterial color={ROOF_COLOR} />
        </mesh>
        <Battlement position={[0, 2.4, 0.9]} length={1.8} thickness={0.2} />
        <Battlement position={[0, 2.4, -0.9]} length={1.8} thickness={0.2} />
      </group>

      {/* Outer guard tower (north-west) */}
      <group position={[-9, 0, -7]}>
        <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 2.8, 1.6]} />
          <meshStandardMaterial color={TOWER_COLOR} />
        </mesh>
        <mesh position={[0, 2.6, 0]} castShadow>
          <coneGeometry args={[1, 0.8, 6]} />
          <meshStandardMaterial color={ROOF_COLOR} />
        </mesh>
        <Battlement position={[0, 2.2, 0.8]} length={1.6} thickness={0.2} />
      </group>
    </group>
  );
}
