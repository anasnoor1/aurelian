import Particles from "@tsparticles/react";
  
export default function ParticleBackground() {
  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: false,
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        particles: {
          color: { value: "#c8aa64" },
          links: { enable: false },
          move: { enable: true, speed: 0.3, direction: "none", outModes: { default: "out" } },
          number: { value: 40, density: { enable: true } },
          opacity: { value: { min: 0.1, max: 0.4 } },
          size: { value: { min: 1, max: 2 } },
          shape: { type: "circle" },
        },
        detectRetina: true,
      }}
      className="absolute inset-0 pointer-events-none"
    />
  );
}
