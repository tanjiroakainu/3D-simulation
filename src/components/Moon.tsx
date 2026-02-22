export function Moon() {
  return (
    <group position={[14, 20, -14]}>
      <mesh>
        <sphereGeometry args={[3.2, 32, 32]} />
        <meshBasicMaterial color="#f5ecd8" />
      </mesh>
      <pointLight color="#f0e6c8" intensity={0.7} distance={80} />
    </group>
  );
}
