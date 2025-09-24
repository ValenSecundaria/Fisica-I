"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

interface ChartZoomProps {
  chartType: string
  data: { year: string; track: string; driver: string }
  onBack: () => void
}

// Mock data for zoomed chart
const zoomData = [
  { time: 0, speed: 310 },
  { time: 5, speed: 330 },
  { time: 10, speed: 95 },
  { time: 15, speed: 270 },
  { time: 20, speed: 165 },
  { time: 25, speed: 300 },
  { time: 30, speed: 290 },
  { time: 35, speed: 195 },
  { time: 40, speed: 330 },
  { time: 45, speed: 305 },
  { time: 50, speed: 280 },
  { time: 55, speed: 320 },
  { time: 60, speed: 190 },
  { time: 65, speed: 340 },
  { time: 70, speed: 115 },
  { time: 75, speed: 295 },
  { time: 80, speed: 305 },
  { time: 85, speed: 300 },
]

export default function ChartZoom({ chartType, data, onBack }: ChartZoomProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Button onClick={onBack} variant="ghost" className="mr-4">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="relative">
          <div className="bg-red-600 text-white font-bold text-4xl px-6 py-2 transform skew-x-12">F1</div>
          <div className="absolute -right-3 top-0 bg-red-600 h-full w-6 transform skew-x-12"></div>
        </div>
        <div className="text-black text-2xl font-light ml-2 tracking-wider"></div>
      </div>

      {/* Chart Title */}
      <div className="text-center mb-8">
        <div className="bg-purple-100 text-purple-800 px-6 py-3 rounded-lg inline-block mb-4">Grafica de Velocidad</div>
        <h2 className="text-3xl font-semibold">Velocidad vs Tiempo</h2>
      </div>

      {/* Main Chart */}
      <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
        <ResponsiveContainer width="100%" height={500}>
          <LineChart data={zoomData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" label={{ value: "Tiempo [s]", position: "insideBottom", offset: -10 }} />
            <YAxis label={{ value: "Velocidad [km/h]", angle: -90, position: "insideLeft" }} domain={[50, 350]} />
            <Line type="monotone" dataKey="speed" stroke="#2563eb" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>

        {/* Zoom Icon */}
        <div className="flex justify-end mt-4">
          <div className="bg-black text-white rounded-full p-2">
            <div className="w-6 h-6 border-2 border-white rounded-full relative">
              <div className="absolute -bottom-1 -right-1 w-2 h-0.5 bg-white transform rotate-45"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Data Panels */}
      <div className="grid grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Datos</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>Piloto: {data.driver}</div>
            <div>Circuito: {data.track}</div>
            <div>Año: {data.year}</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Datos</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>Velocidad máxima: 340 km/h</div>
            <div>Velocidad mínima: 95 km/h</div>
            <div>Velocidad promedio: 245 km/h</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Datos</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>Tiempo total: 85s</div>
            <div>Sectores: 3</div>
            <div>Curvas: 16</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-8 text-sm text-gray-500">
        <div>ui_speed_time.png</div>
        <div>Activar Windows</div>
      </div>
    </div>
  )
}
