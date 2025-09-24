// src/components/Logo.tsx
import React from "react";

type LogoProps = {
  width?: number;     // ancho en px
  showLabel?: boolean; // mostrar "Formula 1" debajo
  className?: string;
};

export default function Logo({ width = 320, showLabel = true, className }: LogoProps) {
  return (
    <div className={`flex flex-col items-center ${className ?? ""}`}>
      <img
        src="/logo_formula1_nuevo.jpg"
        alt="Formula 1"
        width={width}
        style={{ height: "auto", display: "block" }}
      />
      {showLabel && (
        <div className="mt-2 text-2xl md:text-3xl font-light tracking-wide">
         
        </div>
      )}
    </div>
  );
}
