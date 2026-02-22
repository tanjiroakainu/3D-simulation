import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

const SKIN_COLOR = "#e8c4a0";
const TUNIC_COLOR = "#4a6fa5";
const TUNIC_COLOR_2 = "#6b5344";
const TUNIC_COLOR_3 = "#5a4a3a";
const LEG_COLOR = "#3d3d3d";
const WALK_SPEED = 0.15;
const HIGHLIGHT_EMISSIVE = "#333318";

type Waypoint = [number, number];

function lerpPath(path: Waypoint[], t: number): { x: number; z: number; facing: number } {
  const n = path.length;
  if (n < 2) return { x: path[0]?.[0] ?? 0, z: path[0]?.[1] ?? 0, facing: 0 };
  const scaled = (t % 1) * (n - 1);
  const i = Math.floor(scaled) % (n - 1);
  const local = scaled - i;
  const a = path[i];
  const b = path[i + 1];
  if (!a || !b) return { x: a?.[0] ?? 0, z: a?.[1] ?? 0, facing: 0 };
  const x = a[0] + (b[0] - a[0]) * local;
  const z = a[1] + (b[1] - a[1]) * local;
  const facing = Math.atan2(b[0] - a[0], b[1] - a[1]);
  return { x, z, facing };
}

function Person({
  path,
  color = TUNIC_COLOR,
  scale = 1,
  pathOffset = 0,
}: {
  path: Waypoint[];
  color?: string;
  scale?: number;
  pathOffset?: number;
}) {
  const groupRef = useRef<Group>(null);
  const progressRef = useRef(pathOffset);
  const [hovered, setHovered] = useState(false);
  const [selected, setSelected] = useState(false);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    progressRef.current += delta * WALK_SPEED;
    const { x, z, facing } = lerpPath(path, progressRef.current);
    groupRef.current.position.set(x, 0, z);
    groupRef.current.rotation.y = facing;
  });

  const highlight = hovered || selected;
  const s = scale * (hovered ? 1.08 : 1) * (selected ? 1.05 : 1);

  return (
    <group
      ref={groupRef}
      scale={s}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        setHovered(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
        setHovered(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        setSelected((prev) => !prev);
      }}
    >
      {/* Head */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[0.22, 12, 10]} />
        <meshStandardMaterial color={SKIN_COLOR} />
      </mesh>
      {/* Body */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.28, 0.7, 10]} />
        <meshStandardMaterial
          color={color}
          emissive={highlight ? HIGHLIGHT_EMISSIVE : "#000000"}
          emissiveIntensity={highlight ? 0.25 : 0}
        />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.1, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 8]} />
        <meshStandardMaterial color={LEG_COLOR} />
      </mesh>
      <mesh position={[0.1, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 8]} />
        <meshStandardMaterial color={LEG_COLOR} />
      </mesh>
    </group>
  );
}

const WALK_PATHS: Waypoint[][] = [
  [
    [2, 5],
    [4, 4],
    [5, 0],
    [4, -4],
    [0, -5],
    [-4, -4],
    [-5, 0],
    [-4, 4],
    [2, 5],
  ],
  [
    [-5, 2],
    [-3, 5],
    [0, 5],
    [3, 3],
    [5, 0],
    [3, -3],
    [-2, -4],
    [-5, 0],
    [-5, 2],
  ],
  [
    [6, 2],
    [4, 6],
    [0, 6],
    [-3, 4],
    [-5, 0],
    [-3, -4],
    [2, -5],
    [6, -2],
    [6, 2],
  ],
  [
    [0, 6],
    [4, 4],
    [6, 0],
    [4, -4],
    [0, -6],
    [-4, -4],
    [-6, 0],
    [-4, 4],
    [0, 6],
  ],
  [
    [-6, 0],
    [-4, 4],
    [0, 5],
    [4, 3],
    [5, -2],
    [2, -5],
    [-2, -5],
    [-5, -2],
    [-6, 0],
  ],
  [
    [5, 4],
    [2, 6],
    [-2, 5],
    [-5, 2],
    [-5, -2],
    [-2, -5],
    [2, -5],
    [5, -2],
    [5, 4],
  ],
];

const DEFAULT_PATH: Waypoint[] = [[0, 5], [4, 4], [5, 0], [0, 0], [0, 5]];

const PEOPLE_CONFIG: Array<{ path: Waypoint[]; color: string; scale: number; pathOffset: number }> = [
  { path: WALK_PATHS[0] ?? DEFAULT_PATH, color: TUNIC_COLOR, scale: 1, pathOffset: 0 },
  { path: WALK_PATHS[1] ?? DEFAULT_PATH, color: TUNIC_COLOR_2, scale: 1, pathOffset: 0.2 },
  { path: WALK_PATHS[2] ?? DEFAULT_PATH, color: TUNIC_COLOR_3, scale: 0.95, pathOffset: 0.4 },
  { path: WALK_PATHS[3] ?? DEFAULT_PATH, color: TUNIC_COLOR, scale: 0.9, pathOffset: 0.6 },
  { path: WALK_PATHS[4] ?? DEFAULT_PATH, color: TUNIC_COLOR_2, scale: 0.95, pathOffset: 0.15 },
  { path: WALK_PATHS[5] ?? DEFAULT_PATH, color: TUNIC_COLOR_3, scale: 0.9, pathOffset: 0.35 },
];

export function People() {
  return (
    <group>
      {PEOPLE_CONFIG.map((props, i) => (
        <Person key={i} {...props} />
      ))}
    </group>
  );
}
