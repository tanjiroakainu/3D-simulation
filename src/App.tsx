import { CastleScene, DeveloperCredit } from "@/components";

export default function App() {
  return (
    <main
      style={{
        position: "relative",
        width: "100%",
        minWidth: "100%",
        height: "100%",
        minHeight: "100vh",
      }}
    >
      <CastleScene />
      <DeveloperCredit />
    </main>
  );
}
