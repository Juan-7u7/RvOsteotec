"use client";

import React from "react";
import Image from "next/image";
import { WobbleCard } from "@/components/ui/wobble-card";

const WobbleCardDemo = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full px-4">
      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-pink-800 min-h-[500px] lg:min-h-[300px]"
        className=""
      >
        <div className="max-w-xs">
          <h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Explora el cuerpo humano en realidad virtual
          </h2>
          <p className="mt-4 text-left text-base/6 text-neutral-200">
            Sumérgete en una experiencia educativa única, interactuando con un modelo detallado del esqueleto humano. Ideal para estudiantes y profesionales de la salud.
          </p>
        </div>
        <Image
          src="/imagenes/foto_6.jpg"
          width={500}
          height={500}
          alt="Experiencia VR del esqueleto"
          className="absolute -right-4 lg:-right-[40%] -bottom-10 object-contain rounded-2xl"
        />
      </WobbleCard>

      <WobbleCard containerClassName="col-span-1 min-h-[300px] bg-zinc-900">
        <h2 className="max-w-80 text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
          Tecnología inmersiva al alcance de todos
        </h2>
        <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
          Diseñado para ser accesible desde dispositivos Oculus, esta aplicación combina ciencia, tecnología y educación en una sola plataforma.
        </p>
      </WobbleCard>

      <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-blue-900 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
        <div className="max-w-sm">
          <h2 className="max-w-sm md:max-w-lg text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Aprende anatomía como nunca antes
          </h2>
          <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
            Observa, rota y estudia cada hueso del cuerpo humano en un entorno 3D inmersivo. Ideal para clases, talleres o autoaprendizaje.
          </p>
        </div>
        <Image
          src="/imagenes/foto_7.jpg"
          width={500}
          height={500}
          alt="Vista de anatomía detallada"
          className="absolute -right-10 md:-right-[40%] lg:-right-[20%] -bottom-10 object-contain rounded-2xl"
        />
      </WobbleCard>
    </div>
  );
};

export default WobbleCardDemo;
