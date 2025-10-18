"use client";

import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const AnimatedTestimonialsDemo = () => {
  const testimonials = [
    {
      quote:
        "Esta experiencia en realidad virtual es una herramienta innovadora para el aprendizaje anatómico. Me ayudó muchísimo a visualizar mejor el sistema óseo.",
      name: "Jesus Ramirez Baltazar",
      designation: "Docente de Ingeniería Biomédica",
      src: "https://st4.depositphotos.com/37227484/39001/i/450/depositphotos_390015800-stock-photo-arab-doctor-man-standing-with.jpg",
    },
    {
      quote:
        "Incluir esta tecnología en nuestras prácticas ha mejorado el interés y comprensión de los alumnos. Es una gran herramienta pedagógica.",
      name: "Dra. Maria Ramos",
      designation: "Docente en Ingeniería Biomédica",
      src: "https://www.incmnsz.mx/fotosINCMNSZ/Ingenieria-Biomedica/Lisset-Flores-Moreno.jpg",
    },
    {
      quote:
        "El entorno inmersivo permite a los estudiantes interactuar con modelos 3D de forma intuitiva, facilitando el aprendizaje visual.",
      name: "Andrea Arzaba.",
      designation: "Estudiante de 6° semestre",
      src: "https://www.unitec.mx/hs-fs/hubfs/01.UNITEC/2025/05/ingenier%C3%ADa-biom%C3%A9dica-joven-con-pr%C3%B3tesis.jpg?width=1280&height=720&name=ingenier%C3%ADa-biom%C3%A9dica-joven-con-pr%C3%B3tesis.jpg",
    },
    {
      quote:
        "Una excelente forma de reforzar los conocimientos teóricos con exploración práctica en tiempo real. Muy recomendable.",
      name: "Mtro. Luis Castillo",
      designation: "Profesor de Anatomía Aplicada",
      src: "https://www.incmnsz.mx/fotosINCMNSZ/Ingenieria-Biomedica/Martin-Montalvo-Ponce.jpg",
    },
    {
      quote:
        "Con esta plataforma logré entender de forma clara la relación entre estructuras óseas. Me encantó su precisión.",
      name: "Raphael Dias",
      designation: "Estudiante de Ingeniería Biomédica",
      src: "https://www.incmnsz.mx/fotosINCMNSZ/Ingenieria-Biomedica/Luis-Guillermo-Ayala-Torres.jpg",
    },
  ];

  return <AnimatedTestimonials testimonials={testimonials} />;
};

export default AnimatedTestimonialsDemo;
