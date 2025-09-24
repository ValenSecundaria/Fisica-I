"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function LoadingScreen() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev === "..." ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      {/* F1 Logo */}
      <div className="mb-16 flex flex-col items-center">
        <Image
          src="/logo_formula1_nuevo.jpg"   // <- toma la imagen de /public
          alt="Formula 1"
          width={320}
          height={112}                      // aprox. 0.35 * width
          priority
        />
        <div className="text-black text-4xl font-light mt-2 tracking-wider">
          
        </div>
      </div>

      {/* Loading Spinner */}
      <div className="flex items-center space-x-2">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
        <span className="text-gray-600 text-lg">Cargando{dots}</span>
      </div>
    </div>
  );
}
