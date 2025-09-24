"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import Image from "next/image"

interface ComparisonInterfaceProps {
  data: { driver1: string; driver2: string; metric: string }
  onBack: () => void
}

// Mock data for comparison
const comparisonData = [
  { time: 0, speed: 330 },
  { time: 10, speed: 340 },
  { time: 20, speed: 95 },
  { time: 30, speed: 250 },
  { time: 40, speed: 160 },
  { time: 50, speed: 300 },
  { time: 60, speed: 290 },
  { time: 70, speed: 195 },
  { time: 80, speed: 330 },
  { time: 90, speed: 115 },
]

export default function ComparisonInterface({ data, onBack }: ComparisonInterfaceProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Button onClick={onBack} variant="ghost" className="mr-4">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center">
          <Image src="/logo_formula1_nuevo.jpg" alt="Formula 1" width={160} height={56} priority />
          <div className="text-black text-2xl font-light ml-2 tracking-wider">Formula 1</div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Left Side - Driver Info */}
        <div className="w-80">
          <div className="w-64 rounded-lg overflow-hidden mb-8">
            <Image
              src="/pilotos.png"      // <- antes: /images/pilotos.png
              alt="Pilotos de Fórmula 1"
              width={512}
              height={384}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          <div className="space-y-4">
            <div className="text-lg font-semibold">Grafica de Velocidad</div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <div className="text-sm font-medium mb-2">Corredor 1</div>
              <div className="text-gray-600">{data.driver1}</div>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <div className="text-sm font-medium mb-2">Corredor 2</div>
              <div className="text-gray-600">{data.driver2}</div>
            </div>
          </div>
        </div>

        {/* Right Side - Chart */}
        <div className="flex-1">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-6 text-center">Velocidad vs Tiempo</h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" label={{ value: "Tiempo [s]", position: "insideBottom", offset: -10 }} />
                <YAxis label={{ value: "Velocidad [km/h]", angle: -90, position: "insideLeft" }} />
                <Line type="monotone" dataKey="speed" stroke="#2563eb" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>

            <div className="flex justify-between items-center mt-4">
              <div className="text-sm text-gray-500">ui_speed_time.png</div>
              <div className="text-sm text-gray-400">Activar Windows</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
