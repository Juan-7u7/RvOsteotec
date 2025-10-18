"use client";
import { CardStack } from "@/components/ui/card-stack";
import { cn } from "@/lib/utils";
export function CardStackDemo() {
  return (
    <div className="h-[40rem] flex items-center justify-center w-full">
      <CardStack items={CARDS} />
    </div>
  );
}

// Small utility to highlight the content of specific section of a testimonial content
export const Highlight = ({
  children,
  className
}) => {
  return (
    <span
      className={cn(
        "font-bold bg-blue-100 text-blue-700 dark:bg-blue-700/[0.2] dark:text-emerald-500 px-1 py-0.5",
        className
      )}>
      {children}
    </span>
  );
};

const CARDS = [
  {
    id: 0,
    name: "Dra. Sofía Reyes",
    designation: "Investigadora en Neurorehabilitación",
    content: (
      <p>
        {/* Estas simulaciones son asombrosas,{" "}
        <Highlight>la inmersión que ofrecen</Highlight> acelera la recuperación
        de pacientes. */}
      </p>
    ),
  },
  {
    id: 1,
    name: "Javier Ríos",
    designation: "Arquitecto de Realidades Quirúrgicas",
    content: (
      <p>
        {/* No me convencen los modelos anatómicos de plástico,{" "}
        <Highlight>la retroalimentación háptica es nula</Highlight>. */}
      </p>
    ),
  },
  {
    id: 2,
    name: "Dr. Alejandro Vargas",
    designation: "Director de Ética en Simulación",
    content: (
      <p>
        {/* La primera regla de la
        <Highlight>simulación quirúrgica</Highlight> es que la seguridad del paciente
        es innegociable. */}
      </p>
    ),
  },
];
