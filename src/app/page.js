"use client";

import React from "react";
import ResponsiveBanner from "@/componentes/banner";
import BackgroundParticles from "@/componentes/fondo";
import TextGenerateEffectDemo from "@/componentes/descripcion";
import { CarouselDemo } from "@/componentes/carusel";
import WobbleCardDemo from "@/componentes/queso";
import AnimatedTestimonialsDemo from "@/componentes/testimonios";
import YouTubeEmbed from "@/componentes/video";
import Footer from "@/componentes/footer";
import VisitCounter from "@/componentes/visitas";
import WebDropdown from "@/componentes/componentes_web/web";
import {TimelineDemo} from "@/componentes/herramientas";

export default function Home() {
  return (
    <BackgroundParticles>
      <main className="flex flex-col items-center w-full p-8 gap-16 scroll-smooth">

        {/* Sección Inicio */}
        <section id="inicio" className="w-full">
          <WebDropdown />
          <ResponsiveBanner />
          <TextGenerateEffectDemo />
        </section>

        {/* Sección Sobre Nosotros */}
        <section id="sobre" className="w-full">
          <CarouselDemo />
          {/* <StickyScroll /> */}
          <TimelineDemo />
          <WobbleCardDemo />
        </section>

        {/* Sección Testimonios */}
        <section id="testimonios" className="w-full">
          <AnimatedTestimonialsDemo />
        </section>

        {/* Sección Video */}
        <section className="w-full">
          <YouTubeEmbed />
          <VisitCounter />
        </section>

      </main>

      <Footer />
    </BackgroundParticles>
  );
}
