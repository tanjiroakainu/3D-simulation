const WALL_COLOR = "#9b8570";
const WALL_COLOR_2 = "#7a6b5a";
const ROOF_COLOR = "#4a3728";
const ROOF_COLOR_2 = "#5c4430";
const DOOR_COLOR = "#3d2e1f";
const WINDOW_DARK = "#1a1510";

function House({
  position,
  width,
  depth,
  height,
  roofHeight,
  wallColor,
  roofColor,
  hasDoor,
}: {
  position: [number, number, number];
  width: number;
  depth: number;
  height: number;
  roofHeight: number;
  wallColor: string;
  roofColor: string;
  hasDoor: boolean;
}) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>
      <mesh position={[0, height + roofHeight / 2, 0]} castShadow>
        <coneGeometry args={[Math.max(width, depth) * 0.72, roofHeight, 4]} />
        <meshStandardMaterial color={roofColor} />
      </mesh>
      {hasDoor && (
        <mesh position={[0, 0.5, depth / 2 + 0.01]} receiveShadow>
          <planeGeometry args={[0.4, 0.9]} />
          <meshStandardMaterial color={DOOR_COLOR} />
        </mesh>
      )}
      <mesh position={[width / 2 - 0.2, height * 0.6, depth / 2 + 0.01]} receiveShadow>
        <planeGeometry args={[0.35, 0.4]} />
        <meshStandardMaterial color={WINDOW_DARK} />
      </mesh>
    </group>
  );
}

const HOUSE_CONFIGS = [
  { position: [12, 0, 8] as [number, number, number], width: 2.2, depth: 2, height: 1.4, roofHeight: 0.9, wallColor: WALL_COLOR, roofColor: ROOF_COLOR, hasDoor: true },
  { position: [14, 0, 4] as [number, number, number], width: 1.8, depth: 1.8, height: 1.2, roofHeight: 0.75, wallColor: WALL_COLOR_2, roofColor: ROOF_COLOR_2, hasDoor: true },
  { position: [10, 0, -6] as [number, number, number], width: 2, depth: 2.2, height: 1.3, roofHeight: 0.85, wallColor: WALL_COLOR, roofColor: ROOF_COLOR, hasDoor: false },
  { position: [-12, 0, 6] as [number, number, number], width: 2.4, depth: 2.2, height: 1.5, roofHeight: 1, wallColor: WALL_COLOR_2, roofColor: ROOF_COLOR_2, hasDoor: true },
  { position: [-14, 0, -2] as [number, number, number], width: 1.9, depth: 1.9, height: 1.25, roofHeight: 0.8, wallColor: WALL_COLOR, roofColor: ROOF_COLOR, hasDoor: true },
  { position: [-8, 0, -10] as [number, number, number], width: 2.1, depth: 2, height: 1.35, roofHeight: 0.88, wallColor: WALL_COLOR_2, roofColor: ROOF_COLOR_2, hasDoor: false },
  { position: [6, 0, 12] as [number, number, number], width: 2.3, depth: 2.1, height: 1.45, roofHeight: 0.95, wallColor: WALL_COLOR, roofColor: ROOF_COLOR, hasDoor: true },
  { position: [-4, 0, 12] as [number, number, number], width: 1.7, depth: 1.8, height: 1.1, roofHeight: 0.7, wallColor: WALL_COLOR_2, roofColor: ROOF_COLOR_2, hasDoor: true },
  { position: [16, 0, -4] as [number, number, number], width: 2, depth: 1.9, height: 1.3, roofHeight: 0.82, wallColor: WALL_COLOR, roofColor: ROOF_COLOR, hasDoor: false },
];

export function Houses() {
  return (
    <group>
      {HOUSE_CONFIGS.map((props, i) => (
        <House key={i} {...props} />
      ))}
    </group>
  );
}
