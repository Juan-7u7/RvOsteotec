import Image from "next/image";
import React from "react";

const ResponsiveBanner = () => {
  return (
    <header className="w-full z-10 flex justify-center items-center px-4 md:px-8 lg:px-16 bg-transparent">
      <Image
        src="/imagenes/banner.png"
        alt="Banner OsteoTec"
        width={1200}
        height={400}
        className="w-full max-w-[90%] sm:max-w-[600px] md:max-w-[800px] lg:max-w-[1000px] h-auto object-contain pointer-events-none"
        priority
      />

    </header>

  );
};

export default ResponsiveBanner;
