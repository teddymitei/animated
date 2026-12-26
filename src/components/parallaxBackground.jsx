import { motion, useScroll, useTransform } from "motion/react";

// Where the browser can tie an animation to scrolling, it moves the layers itself (see index.css),
// in step with the page. Older browsers use the script version below.
const NATIVE = CSS.supports("animation-timeline: scroll(root)");

const layer = (image) => ({
  backgroundImage: `url(/assets/${image}.webp)`,
  backgroundPosition: "bottom",
  backgroundSize: "cover",
});

const Layers = ({ far, planets, middle }) => (
  <section className="absolute inset-0 bg-black/40">
    <div className="relative h-screen overflow-y-hidden">
      <div className="absolute inset-0 w-full h-screen -z-50" style={layer("sky")} />
      <motion.div className="absolute inset-0 -z-40 parallax-far" style={{ ...layer("mountain-3"), y: far }} />
      <motion.div className="absolute inset-0 -z-30 parallax-planets" style={{ ...layer("planets"), x: planets }} />
      <motion.div className="absolute inset-0 -z-20 parallax-middle" style={{ ...layer("mountain-2"), y: middle }} />
      <div className="absolute inset-0 -z-10" style={layer("mountain-1")} />
    </div>
  </section>
);

const ScriptedLayers = () => {
  const { scrollYProgress } = useScroll();
  const far = useTransform(scrollYProgress, [0, 0.5], ["0%", "70%"]);
  const planets = useTransform(scrollYProgress, [0, 0.5], ["0%", "-20%"]);
  const middle = useTransform(scrollYProgress, [0, 0.5], ["0%", "30%"]);
  return <Layers far={far} planets={planets} middle={middle} />;
};

const ParallaxBackground = NATIVE ? Layers : ScriptedLayers;

export default ParallaxBackground;
