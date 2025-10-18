"use client";
import React from "react";
import Image from "next/image";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";

const content = [
  {
    title: "Unity",
    description:
      "Motor de entornos virtuales 3-D que se uso para el desarrollo de OsteoTec, usando como base Unity 6.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <Image
          src="https://unity.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Ffuvbjjlp%2Fproduction%2F6d1df49565a2ad20ffa8386f1465ba52039133e3-1920x1080.png&w=3840&q=75"
          width={200}
          height={200}
          alt="Unity logo"
        />
      </div>
    ),
  },
  {
    title: "Meta",
    description:
      "Usando el SDK oficial de Meta se logró desarrollar interacciones naturales y agradables al usuario.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <Image
          src="https://www.stocksbnb.com/wp-content/uploads/2022/08/meta-logo-1.png"
          width={200}
          height={200}
          alt="Meta logo"
        />
      </div>
    ),
  },
  {
    title: "Blender",
    description:
      "En conjunto a esta herramienta logramos modelados intuitivos y funcionales.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Blender_logo_no_text.svg/2503px-Blender_logo_no_text.svg.png"
          width={200}
          height={200}
          alt="Blender logo"
        />
      </div>
    ),
  },
  {
    title: "C#",
    description:
      "Código usado en todas las interacciones y objetos de este entorno.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <Image
          src="https://sitecloudy.com/wp-content/uploads/2023/07/Que-es-C-y-cuales-son-sus-ventajas-y-desventajas-2.png"
          width={200}
          height={200}
          alt="C# logo"
        />
      </div>
    ),
  },
];

const StickyScrollRevealDemo = () => {
  return (
    <div className="w-full py-4">
      <StickyScroll content={content} />
    </div>
  );
};

export default StickyScrollRevealDemo;
