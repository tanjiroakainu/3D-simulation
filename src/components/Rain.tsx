import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";

const DROP_COUNT = 2000;
const FALL_SPEED = 28;
const AREA = 40;
const HEIGHT = 35;

export function Rain() {
  const ref = useRef<Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(DROP_COUNT * 3);
    for (let i = 0; i < DROP_COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * AREA * 2;
      arr[i * 3 + 1] = Math.random() * HEIGHT;
      arr[i * 3 + 2] = (Math.random() - 0.5) * AREA * 2;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    const points = ref.current;
    if (!points?.geometry) return;
    const a = points.geometry.attributes.position;
    if (!a?.array) return;
    const arr = a.array as Float32Array;
    for (let i = 0; i < DROP_COUNT; i++) {
      const j = i * 3 + 1;
      const y = arr[j] ?? 0;
      const next = y - delta * FALL_SPEED;
      arr[j] = next < -2 ? next + HEIGHT + 2 : next;
    }
    a.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={DROP_COUNT} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        transparent
        opacity={0.82}
        color="#b8d4e8"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
