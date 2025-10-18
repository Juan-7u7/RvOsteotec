                   "use client";
import React from "react";

import ResponsiveBanner from "@/componentes/banner";
import BackgroundParticles from "@/componentes/fondo";
import Footer from "@/componentes/footer";
import WebDropdown from "@/componentes/componentes_web/web";
import {MacbookScrollDemo} from "@/componentes/componentes_web/vista";
import VisitCounter from "@/componentes/visitas";
import {DraggableCardDemo} from "@/componentes/componentes_web/images";
import {BentoGridDemo} from "@/componentes/componentes_web/tec";
import  {CardStackDemo} from "@/componentes/componentes_web/test";
import {TimelineDemo} from "@/componentes/componentes_web/lineatec";


export default function VistaWebGL() {
  return (
    <BackgroundParticles>
      <main className="flex flex-col items-center w-full p-8 gap-16 scroll-smooth">
        
        {/* Dropdown y Banner */}
        <section id="inicio" className="w-full">
          <WebDropdown />
          <ResponsiveBanner />
          <div className="text-center mt-10">
            <h1 className="text-4xl font-bold text-white">Versión WebGL</h1>
            <p className="text-lg text-gray-300 mt-4">
              Una plataforma accesible 24/7. 
            </p>
          </div>
        </section>

        {/* Sección Sobre Nosotros */}
        <section id="sobre" className="w-full">
        <MacbookScrollDemo/>
        <DraggableCardDemo/>
        <TimelineDemo/>
        {/* <BentoGridDemo/> */}

        </section>

        {/* Sección Testimonios */}
        <section id="testimonios" className="w-full">
          <CardStackDemo/>
        </section>

        {/* Sección Video */}
        <section className="w-full">
          <VisitCounter />
        </section>

      </main>

      <Footer />
    </BackgroundParticles>
  );
}
