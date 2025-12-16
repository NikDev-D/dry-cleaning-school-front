import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles";
import type { ISourceOptions } from "@tsparticles/engine";

export function ChemistryNetworkBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadFull(engine); // ← грузим полный движок (image shape включён)
    }).then(() => setReady(true));
  }, []);

  if (!ready) return null;

  const options: ISourceOptions = {
    background: {
      color: "#002a63", // синий фон
    },
    particles: {
      number: {
        value: 50,
      },

      shape: {
        type: "image",
        options: {
          image: [
            { src: "/icons/water.svg", width: 32, height: 32 },
            { src: "/icons/alkali.svg", width: 32, height: 32 },
            { src: "/icons/foam.svg", width: 32, height: 32 },
            { src: "/icons/molecule.svg", width: 32, height: 32 },
            { src: "/icons/acid.svg", width: 32, height: 32 },
            { src: "/icons/alkali-element.svg", width: 32, height: 32 },
            { src: "/icons/peroxide-element.svg", width: 32, height: 32 },
            { src: "/icons/water-element.svg", width: 32, height: 32 },
            { src: "/icons/sofa.svg", width: 32, height: 32 },
            { src: "/icons/armchair.svg", width: 32, height: 32 },
            { src: "/icons/extractor.svg", width: 32, height: 32 },
          ],
        },
      },

      opacity: { value: 1 },
      size: { value: 22 },

      move: {
        enable: true,
        speed: 2,
      },

      links: {
        enable: true,
        distance: 100,
        color: "#00f12c",
        opacity: 1,
        width: 2,
      },
    },

    detectRetina: true,
  };

  return (
    <Particles
      id="chemistry-network"
      className="absolute inset-0  opacity-100"
      options={options}
    />
  );
}
