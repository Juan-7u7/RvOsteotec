"use client";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";

const words = "Una experiencia en realidad virtual enfocada a la educacion en la salud.";

const TextGenerateEffectDemo = () => {
  return (
    <div className="text-blue-500"> {/* Aquí cambia el color */}
      <TextGenerateEffect words={words} />
    </div>
  );
};

export default TextGenerateEffectDemo;
