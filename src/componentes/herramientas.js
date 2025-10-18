import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { LinkPreview } from "@/components/ui/link-preview";

export function TimelineDemo() {
    const data = [
        {
            title: "Z-anatomy",
            content: (
                <div>
                    <p className="mb-8 text-xs font-normal !text-white md:text-sm">
                        Con apoyo de los modelos del proyecto{" "}
                        <LinkPreview
                            url="https://www.z-anatomy.com"
                            className="!text-white font-bold underline"
                        >
                            Z-Anatomy
                        </LinkPreview>

                        usados para la elaboración de este proyecto.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        <img
                            src="/imagenes/z-anatomy_2.jpg"
                            alt="startup template"
                            width={500}
                            height={500}
                            className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                        />
                        <img
                            src="/imagenes/z-anatomy_1.jpg"
                            alt="startup template"
                            width={500}
                            height={500}
                            className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                        />
                        {/* <img
                            src="https://assets.aceternity.com/templates/startup-3.webp"
                            alt="startup template"
                            width={500}
                            height={500}
                            className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                        />
                        <img
                            src="https://assets.aceternity.com/templates/startup-4.webp"
                            alt="startup template"
                            width={500}
                            height={500}
                            className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                        /> */}
                    </div>
                </div>
            ),
        },
        {
            title: "Unity",
            content: (
                <div>
                  <p className="mb-8 text-xs font-normal !text-white md:text-sm">
                    Llegamos a la etapa de modelado del entorno mediante{" "}
                    <LinkPreview
                      url="https://unity.com/es"
                      className="!text-white font-bold underline"
                    >
                      Unity
                    </LinkPreview>.
                  </p>
                  <p className="mb-8 text-xs font-normal !text-white md:text-sm">
                    Haciendo pruebas de usabilidad obteniendo resultados positivos.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <img
                      src="/imagenes/foto_1.jpg"
                      alt="hero template"
                      width={500}
                      height={500}
                      className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                    />
                    <img
                      src="/imagenes/foto_9.jpg"
                      alt="feature template"
                      width={500}
                      height={500}
                      className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                    />
                    <img
                      src="/imagenes/foto_10.jpg"
                      alt="bento template"
                      width={500}
                      height={500}
                      className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                    />
                    <img
                      src="/imagenes/foto_11.jpg"
                      alt="cards template"
                      width={500}
                      height={500}
                      className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                    />
                  </div>
                </div>
              ),
        },
        {
            title: "Meta",
            content: (
              <div>
                <p className="mb-4 text-xs font-normal !text-white md:text-sm">
                  Usando el SDK de{" "}
                  <LinkPreview
                    url="https://developers.meta.com/horizon"
                    className="!text-white font-bold underline"
                  >
                    Meta
                  </LinkPreview>{" "}
                  Horizon Developers con herramientas como:
                </p>
                <div className="mb-8">
                  {[
                    "Grabbable",
                    "HandGrabInteractable",
                    "HandGrabFreeTransformer",
                    "Teleport",
                    "PokeInteraction",
                  ].map((text, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs !text-white md:text-sm"
                    >
                      ✅ {text}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <img
                    src="/imagenes/tec_1.png"
                    alt="hero template"
                    width={500}
                    height={500}
                    className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                  />
                  <img
                    src="/imagenes/tec_2.png"
                    alt="feature template"
                    width={500}
                    height={500}
                    className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                  />
                  <img
                    src="/imagenes/tec_3.png"
                    alt="bento template"
                    width={500}
                    height={500}
                    className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                  />
                  <img
                    src="/imagenes/tec_4.png"
                    alt="cards template"
                    width={500}
                    height={500}
                    className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
                  />
                </div>
              </div>
            ),
          },
    ];

    return (
        <div className="relative w-full overflow-clip">
            <Timeline data={data} />
        </div>
    );
}
