"use client";

import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-t from-neutral-900 via-neutral-800 to-neutral-900 text-white px-6 py-12 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo + descripción */}
        <div>
          <h2 className="text-2xl font-bold mb-4">OsteoTec</h2>
          <p className="text-sm text-neutral-400">
            Innovación educativa en realidad virtual. Exploración anatómica avanzada para estudiantes y profesionales.
          </p>
        </div>

        {/* Navegación */}
        <div>
          <h3 className="font-semibold mb-4">Enlaces</h3>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li><a href="#" className="hover:text-white transition">Inicio</a></li>
            <li><a href="#sobre" className="hover:text-white transition">Sobre Nosotros</a></li>
            <li><a href="#testimonios" className="hover:text-white transition">Testimonios</a></li>
          </ul>
        </div>

        {/* Información */}
        <div>
          <h3 className="font-semibold mb-4">Contacto</h3>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>Email: contacto@osteotec.com</li>
            <li>Tel: +52 55 1234 5678</li>
            <li>Ubicación: Tehuacán, Puebla</li>
          </ul>
        </div>

        {/* Redes sociales */}
        <div>
          <h3 className="font-semibold mb-4">Síguenos</h3>
          <div className="flex space-x-4 text-neutral-400">
            <a href="#"><FaFacebookF className="hover:text-white transition" /></a>
            <a href="#"><FaTwitter className="hover:text-white transition" /></a>
            <a href="#"><FaLinkedinIn className="hover:text-white transition" /></a>
            <a href="#"><FaInstagram className="hover:text-white transition" /></a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-neutral-700 pt-6 text-center text-sm text-neutral-500">
        <p>© {new Date().getFullYear()} OsteoTec. Todos los derechos reservados.</p>
        <p className="mt-2">Desarrollado por: Libni Belen Gil Carrera y Juan Carlos Hernandez Trujillo</p>
      </div>
    </footer>
  );
};

export default Footer;
