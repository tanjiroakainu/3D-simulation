import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Castle, Clouds, Moon, People, Rain, RiotCrowd } from "@/components";

const SKY_COLOR = "#1a2030";
const FOG_NEAR = 25;
const FOG_FAR = 55;

export function CastleScene() {
  return (
    <Canvas
      camera={{ position: [12, 8, 12], fov: 50 }}
      shadows
      gl={{ antialias: true }}
    >
      <color attach="background" args={[SKY_COLOR]} />
      <fog attach="fog" args={[SKY_COLOR, FOG_NEAR, FOG_FAR]} />
      <ambientLight intensity={0.32} color="#c8d4e8" />
      <directionalLight
        position={[10, 20, 10]}
        intensity={0.95}
        color="#e8eaf0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <directionalLight position={[-5, 10, -5]} intensity={0.22} color="#d0d8e8" />
      <Moon />
      <Clouds />
      <Castle />
      <Rain />
      <People />
      <RiotCrowd />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={8}
        maxDistance={40}
        maxPolarAngle={Math.PI / 2 - 0.1}
      />
    </Canvas>
  );
}
