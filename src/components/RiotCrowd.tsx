import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

const SKIN_COLOR = "#e8c4a0";
const LEG_COLOR = "#3d3d3d";
const RIOT_COLORS = ["#c03030", "#e06020", "#c050a0", "#3030c0", "#20a030", "#a08020", "#806040"];

function seed(s: number) {
  const x = Math.sin(s) * 10000;
  return x - Math.floor(x);
}

function RiotPerson({
  basePosition,
  colorIndex,
  phase,
  scale,
}: {
  basePosition: [number, number, number];
  colorIndex: number;
  phase: number;
  scale: number;
}) {
  const groupRef = useRef<Group>(null);
  const armLRef = useRef<Group>(null);
  const armRRef = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime + phase;
    if (!groupRef.current) return;
    const g = groupRef.current;
    g.position.x = basePosition[0] + Math.sin(t * 3.2) * 0.6;
    g.position.z = basePosition[2] + Math.cos(t * 2.7) * 0.6;
    g.position.y = Math.abs(Math.sin(t * 6)) * 0.15;
    g.rotation.y = t * 5 + phase;
    g.rotation.x = Math.sin(t * 4) * 0.12;
    const punchL = Math.sin(t * 14) * 1.4 - 0.3;
    const punchR = Math.sin(t * 14 + Math.PI) * 1.4 + 0.3;
    if (armLRef.current) armLRef.current.rotation.x = punchL;
    if (armRRef.current) armRRef.current.rotation.x = punchR;
  });

  const color = RIOT_COLORS[colorIndex % RIOT_COLORS.length] ?? RIOT_COLORS[0];

  return (
    <group ref={groupRef} scale={scale}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[0.2, 10, 8]} />
        <meshStandardMaterial color={SKIN_COLOR} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.24, 0.65, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[-0.1, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.45, 6]} />
        <meshStandardMaterial color={LEG_COLOR} />
      </mesh>
      <mesh position={[0.1, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.45, 6]} />
        <meshStandardMaterial color={LEG_COLOR} />
      </mesh>
      <group ref={armLRef} position={[-0.28, 1.1, 0]} rotation={[0.8, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.4, 6]} />
          <meshStandardMaterial color={SKIN_COLOR} />
        </mesh>
      </group>
      <group ref={armRRef} position={[0.28, 1.1, 0]} rotation={[-0.8, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.4, 6]} />
          <meshStandardMaterial color={SKIN_COLOR} />
        </mesh>
      </group>
    </group>
  );
}

const CROWD_POSITIONS: Array<[number, number, number]> = [];
const CENTER_X = 4;
const CENTER_Z = 3;
const SPREAD = 2.5;
for (let i = 0; i < 14; i++) {
  const a = seed(i * 1.3) * Math.PI * 2;
  const r = seed(i * 2.1) * SPREAD;
  CROWD_POSITIONS.push([
    CENTER_X + Math.cos(a) * r,
    0,
    CENTER_Z + Math.sin(a) * r,
  ]);
}
const CENTER_X2 = -4;
const CENTER_Z2 = -2;
for (let i = 0; i < 10; i++) {
  const a = seed(i * 1.7 + 10) * Math.PI * 2;
  const r = seed(i * 2.3 + 10) * SPREAD * 0.8;
  CROWD_POSITIONS.push([
    CENTER_X2 + Math.cos(a) * r,
    0,
    CENTER_Z2 + Math.sin(a) * r,
  ]);
}

export function RiotCrowd() {
  return (
    <group>
      {CROWD_POSITIONS.map((pos, i) => (
        <RiotPerson
          key={i}
          basePosition={pos}
          colorIndex={i}
          phase={seed(i * 5) * 100}
          scale={0.85 + seed(i * 7) * 0.25}
        />
      ))}
    </group>
  );
}
