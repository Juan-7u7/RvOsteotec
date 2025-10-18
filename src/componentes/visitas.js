"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const VisitCounter = () => {
  const [visits, setVisits] = useState(null);

  useEffect(() => {
    const fetchVisits = async () => {
      // Obtener visitas actuales
      const { data, error } = await supabase
        .from("visitas")
        .select("visitas")
        .eq("id", 1)
        .single();

      if (error) {
        console.error("Error al obtener visitas:", error);
        return;
      }

      const current = data.visitas || 0;
      const updated = current + 1;

      // Actualizar visitas en Supabase
      const { error: updateError } = await supabase
        .from("visitas")
        .update({ visitas: updated })
        .eq("id", 1);

      if (updateError) {
        console.error("Error al actualizar visitas:", updateError);
        return;
      }

      setVisits(updated);
    };

    fetchVisits();
  }, []);

  return (
    <div className="w-full flex items-center justify-center p-4">
      <div className="bg-neutral-800 text-white rounded-2xl p-6 shadow-lg text-center w-full max-w-xs">
        <h3 className="text-xl font-semibold mb-2">Contador de Visitas</h3>
        <p className="text-4xl font-bold">{visits !== null ? visits : "Cargando..."}</p>
        <p className="text-sm text-neutral-400 mt-2">Gracias por visitarnos</p>
      </div>
    </div>
  );
};

export default VisitCounter;
