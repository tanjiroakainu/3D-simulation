import { useMemo } from "react";

const TRUNK_COLOR = "#4a3728";
const FOLIAGE_COLOR = "#1a3d1a";
const FOLIAGE_COLOR_DARK = "#0d2d0d";
const TREE_RADIUS_MIN = 18;
const TREE_RADIUS_MAX = 26;
const TREE_COUNT = 24;

function seed(s: number) {
  const x = Math.sin(s) * 10000;
  return x - Math.floor(x);
}

export function Trees() {
  const treeData = useMemo(() => {
    const out: Array<{ x: number; z: number; scale: number; foliageVariant: number }> = [];
    for (let i = 0; i < TREE_COUNT; i++) {
      const t = seed(i * 1.7);
      const r = TREE_RADIUS_MIN + t * (TREE_RADIUS_MAX - TREE_RADIUS_MIN);
      const angle = seed(i * 2.1) * Math.PI * 2;
      out.push({
        x: Math.cos(angle) * r,
        z: Math.sin(angle) * r,
        scale: 0.7 + seed(i * 3) * 0.6,
        foliageVariant: i % 2,
      });
    }
    return out;
  }, []);

  return (
    <group>
      {treeData.map(({ x, z, scale, foliageVariant }, i) => (
        <group key={i} position={[x, 0, z]} scale={scale}>
          <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.25, 0.4, 2.4, 8]} />
            <meshStandardMaterial color={TRUNK_COLOR} />
          </mesh>
          <mesh position={[0, 3.8, 0]} castShadow>
            <coneGeometry args={[1.8, 2.2, 8]} />
            <meshStandardMaterial color={foliageVariant === 0 ? FOLIAGE_COLOR : FOLIAGE_COLOR_DARK} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
