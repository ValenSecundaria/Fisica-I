"use client"

import { Button } from "@/components/ui/button"
import Logo from "@/components/logo"
import Image from "next/image"

interface MainPageProps {
  onAnalyzeDriver: () => void
  onCompareDrivers: () => void
}

export default function MainPage({ onAnalyzeDriver, onCompareDrivers }: MainPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      {/* F1 Logo */}
      <div className="mb-16">
        <Logo width={320} showLabel />
      </div>

      {/* Main Buttons */}
      <div className="flex flex-col md:flex-row gap-8 mb-16">
        <Button
          onClick={onAnalyzeDriver}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400 rounded-full px-12 py-6 text-xl font-medium transition-all duration-200"
        >
          Analizar Corredor
        </Button>
        <Button
          onClick={onCompareDrivers}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400 rounded-full px-12 py-6 text-xl font-medium transition-all duration-200"
        >
          Comparar 2 Corredores
        </Button>
      </div>

      {/* Pilotos (imagen única desde /public) */}
      <div className="w-full max-w-3xl rounded-lg overflow-hidden shadow-sm">
        <Image
          src="/pilotos.png"            // <- está en /public
          alt="Pilotos de Fórmula 1"
          width={1200}
          height={600}
          className="w-full h-auto object-cover"
          priority
        />
      </div>
    </div>
  )
}
