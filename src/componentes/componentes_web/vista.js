import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";

export function MacbookScrollDemo() {
  return (
    <div className="overflow-hidden dark:bg-[#0B0B0F] bg-dark w-full px-4 sm:px-10 md:px-12 max-w-screen-xl mx-auto">
      <MacbookScroll
        title={
          <div className="text-center">
            <span className="text-white">
              Una experiencia para todos en donde sea...<br /> WebGL
            </span>
            <p className="text-base text-gray-300 mt-2">
              Da clic sobre el icono para probar el entorno interactivo.
            </p>
          </div>
        }
        badge={
          <a href="https://osteotecweb.netlify.app/" target="_blank" rel="noopener noreferrer">
            <Badge className="h-10 w-10 transform -rotate-12" />
          </a>
        }
        src={`/imagenes/vista.png`}
        showGradient={false}
      />
    </div>
  );
}

// Badge with local project icon
const Badge = ({ className }) => {
  return (
    <img
      src="/favicon.ico"
      alt="OsteoTec Logo"
      width={24}
      height={24}
      className={className}
    />
  );
};
