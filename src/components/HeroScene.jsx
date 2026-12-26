import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerformanceMonitor } from "@react-three/drei";
import { easing } from "maath";
import { Suspense, useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { Astronaut } from "./Astronaut";
import Loader from "./Loader";

// The 3D picture never draws more pixels than this, however big the screen is.
const PIXEL_BUDGET = 1_900_000;
const sharpness = () => Math.min(window.devicePixelRatio, 2, Math.sqrt(PIXEL_BUDGET / (window.innerWidth * window.innerHeight)));

export default function HeroScene({ active }) {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const [base, setBase] = useState(sharpness);
  const [quality, setQuality] = useState(1);

  useEffect(() => {
    let timer;
    const resize = () => { clearTimeout(timer); timer = setTimeout(() => setBase(sharpness()), 200); };
    window.addEventListener("resize", resize);
    return () => { clearTimeout(timer); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 1, 3] }}
      dpr={base * quality}
      frameloop={active ? "always" : "never"}
      resize={{ scroll: false }}
      gl={{ powerPreference: "high-performance" }}
    >
      {/* Slower computers get a slightly softer picture instead of a jerky one. */}
      <PerformanceMonitor flipflops={2} bounds={() => [40, 57]} onDecline={() => setQuality((q) => Math.max(0.6, q - 0.2))} />
      <Suspense fallback={<Loader />}>
        <Float>
          <Astronaut scale={isMobile && 0.23} position={isMobile && [0, -1.5, 0]} />
        </Float>
        <Rig />
      </Suspense>
    </Canvas>
  );
}

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta
    );
  });
}
