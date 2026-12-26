import { lazy, Suspense } from "react";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/parallaxBackground";
import { useOnScreen } from "../lib/useOnScreen";
import { hasWebGL } from "../lib/hasWebGL";

// The 3D code loads on its own, so the text and mountains appear without waiting for it.
const HeroScene = lazy(() => import("../components/HeroScene"));

const Hero = () => {
  const [ref, visible] = useOnScreen("0px");
  return (
    <section ref={ref} id="home" className="flex items-start justify-center min-h-screen overflow-hidden md:items-start md:justify-start c-space">
      <HeroText active={visible} />
      <ParallaxBackground />
      <figure
        className="absolute inset-0"
        style={{ width: "100vw", height: "100vh" }}
      >
        <Suspense fallback={null}>
          {hasWebGL && <HeroScene active={visible} />}
        </Suspense>
      </figure>
    </section>
  );
};

export default Hero;
