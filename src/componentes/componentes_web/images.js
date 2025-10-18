"use client";

import React from "react";
import Image from "next/image";
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";

export function DraggableCardDemo() {
  const items = [
    {
      title: "Experiencia 3D",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwPVNuAo1NSWhqJPdzwop7EYfcm4qzjMCzYw&s",
      className: "absolute top-10 left-[20%] rotate-[-5deg]",
    },
    {
      title: "Accede desde cualquier computadora",
      image:
        "https://cdn-icons-png.freepik.com/512/4208/4208361.png",
      className: "absolute top-40 left-[25%] rotate-[-7deg]",
    },
    {
      title: "cuando quieras",
      image:
        "https://static.vecteezy.com/system/resources/previews/000/642/316/non_2x/vector-24-hours-service-available-icon.jpg",
      className: "absolute top-5 left-[40%] rotate-[8deg]",
    },
    {
      title: "Donde quieras",
      image:
        "https://img.freepik.com/vector-premium/donde-cuando-quieras-icono-compensacion-relleno_1076610-6241.jpg",
      className: "absolute top-32 left-[55%] rotate-[10deg]",
    },
    {
      title: "Intuitivo",
      image:
        "https://cdn-icons-png.flaticon.com/512/9411/9411032.png",
      className: "absolute top-20 right-[35%] rotate-[2deg]",
    },
    {
      title: "Accesible",
      image:
        "https://cdn-icons-png.flaticon.com/512/1512/1512831.png",
      className: "absolute top-24 left-[45%] rotate-[-7deg]",
    },
    {
      title: "Versatil",
      image:
        "https://cdn-icons-png.flaticon.com/512/6961/6961811.png",
      className: "absolute top-8 left-[30%] rotate-[4deg]",
    },
  ];

  return (
    <DraggableCardContainer className="relative flex min-h-screen w-full items-center justify-center overflow-clip">
      <p className="absolute top-1/2 mx-auto max-w-sm -translate-y-3/4 text-center text-2xl font-black text-neutral-400 md:text-4xl dark:text-neutral-800">
  OsteoTecWebGl.
</p>

      {items.map((item) => (
        <DraggableCardBody key={item.title} className={item.className}>
          <Image
            src={item.image}
            alt={item.title}
            width={320}
            height={320}
            className="pointer-events-none relative z-10 h-80 w-80 object-cover"
          />
          <h3 className="mt-4 text-center text-2xl font-bold text-neutral-700 dark:text-neutral-300">
            {item.title}
          </h3>
        </DraggableCardBody>
      ))}
    </DraggableCardContainer>
  );
}
