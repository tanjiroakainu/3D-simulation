import { useRef, useMemo, useLayoutEffect } from "react";
import type { InstancedMesh } from "three";
import * as THREE from "three";

const GRASS_COLOR = "#2d5a27";
const BLADE_WIDTH = 0.04;
const BLADE_HEIGHT = 0.2;
const BLADE_DEPTH = 0.02;
const COUNT = 800;
const INNER_RADIUS = 8;
const OUTER_RADIUS = 28;

function seed(s: number) {
  const x = Math.sin(s) * 10000;
  return x - Math.floor(x);
}

export function Grass() {
  const ref = useRef<InstancedMesh>(null);

  const positions = useMemo(() => {
    const out: [number, number, number][] = [];
    for (let i = 0; i < COUNT; i++) {
      const t = seed(i * 1.1);
      const r = INNER_RADIUS + t * (OUTER_RADIUS - INNER_RADIUS);
      const angle = seed(i * 2.3) * Math.PI * 2;
      out.push([Math.cos(angle) * r, 0, Math.sin(angle) * r]);
    }
    return out;
  }, []);

  const geometry = useMemo(
    () => new THREE.BoxGeometry(BLADE_WIDTH, BLADE_HEIGHT, BLADE_DEPTH),
    []
  );

  useLayoutEffect(() => {
    if (!ref.current) return;
    const matrix = new THREE.Matrix4();
    const quat = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    for (let i = 0; i < positions.length; i++) {
      const p = positions[i];
      if (!p) continue;
      const [x, , z] = p;
      pos.set(x, BLADE_HEIGHT / 2, z);
      quat.setFromEuler(
        new THREE.Euler(
          (seed(i * 5) - 0.5) * 0.2,
          seed(i * 7) * Math.PI * 2,
          0
        )
      );
      matrix.compose(pos, quat, new THREE.Vector3(1, 1, 1));
      ref.current.setMatrixAt(i, matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <instancedMesh
      ref={ref}
      args={[geometry, undefined, COUNT]}
      position={[0, 0, 0]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={GRASS_COLOR} />
    </instancedMesh>
  );
}
