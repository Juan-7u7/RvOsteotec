"use client";

import Carousel from "@/components/ui/carousel";
export function CarouselDemo() {
  const slideData = [
    {
      title: "El Esqueleto Humano.",
      src: "/imagenes/foto_1.jpg",
    },
    {
      title: "Experiencia Inmersiva.",
      src: "/imagenes/foto_2.jpg",
    },
    {
      title: "Aprendizaje Activo y Práctico",
      src: "/imagenes/foto_3.jpg",
    },
    {
      title: "Explora en 360°",
      src: "/imagenes/foto_4.jpg",
    },
  ];
  return (
    <div className="relative overflow-hidden w-full h-full py-20">
      <Carousel slides={slideData} />
    </div>
  );
}
