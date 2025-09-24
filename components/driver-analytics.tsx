"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ZoomIn } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import Image from "next/image"

interface DriverAnalyticsProps {
  data: { year: string; track: string; driver: string }
  onChartZoom: (chartType: string) => void
  onBack: () => void
}

// Mock data for charts
const speedData = [
  { time: 0, speed: 310 },
  { time: 10, speed: 330 },
  { time: 20, speed: 95 },
  { time: 30, speed: 270 },
  { time: 40, speed: 165 },
  { time: 50, speed: 300 },
  { time: 60, speed: 290 },
  { time: 70, speed: 195 },
  { time: 80, speed: 330 },
  { time: 90, speed: 305 },
]

const accelerationData = [
  { time: 0, acceleration: 320 },
  { time: 10, acceleration: 340 },
  { time: 20, speed: 180 },
  { time: 30, acceleration: 260 },
  { time: 40, acceleration: 175 },
  { time: 50, acceleration: 290 },
  { time: 60, acceleration: 300 },
  { time: 70, acceleration: 205 },
  { time: 80, acceleration: 340 },
  { time: 90, acceleration: 315 },
]

const dynamicsData = [
  { time: 0, dynamics: 315 },
  { time: 10, dynamics: 335 },
  { time: 20, dynamics: 185 },
  { time: 30, dynamics: 265 },
  { time: 40, dynamics: 170 },
  { time: 50, dynamics: 295 },
  { time: 60, dynamics: 295 },
  { time: 70, dynamics: 200 },
  { time: 80, dynamics: 335 },
  { time: 90, dynamics: 310 },
]

export default function DriverAnalytics({ data, onChartZoom, onBack }: DriverAnalyticsProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Button onClick={onBack} variant="ghost" className="mr-4">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center">
          <Image src="/logo_formula1_nuevo.jpg" alt="Formula 1" width={160} height={56} priority />
          <div className="text-black text-2xl font-light ml-2 tracking-wider"></div>
        </div>
      </div>

      {/* Analysis Options */}
      <div className="flex gap-4 mb-8">
        <Button className="bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400 rounded-lg px-6 py-3">
          Analizar vuelta mas rapida
        </Button>
        <Button className="bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400 rounded-lg px-6 py-3">
          Analizar vuelta Promedio
        </Button>
        <Button className="bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400 rounded-lg px-6 py-3">
          Analizar vuelta Q3
        </Button>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Velocity Chart */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Velocidad</h3>
            <Button onClick={() => onChartZoom("velocity")} variant="ghost" size="sm">
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-sm text-gray-600 mb-2">Velocidad vs Tiempo</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={speedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Line type="monotone" dataKey="speed" stroke="#2563eb" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="text-xs text-gray-500 mt-2">ui_speed_time.png</div>
        </div>

        {/* Acceleration Chart */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Aceleracion</h3>
            <Button onClick={() => onChartZoom("acceleration")} variant="ghost" size="sm">
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-sm text-gray-600 mb-2">Velocidad vs Tiempo</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={accelerationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Line type="monotone" dataKey="acceleration" stroke="#2563eb" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="text-xs text-gray-500 mt-2">ui_speed_time.png</div>
        </div>

        {/* Dynamics Chart */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Dinamica</h3>
            <Button onClick={() => onChartZoom("dynamics")} variant="ghost" size="sm">
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-sm text-gray-600 mb-2">Velocidad vs Tiempo</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dynamicsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Line type="monotone" dataKey="dynamics" stroke="#2563eb" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="text-xs text-gray-500 mt-2">ui_speed_time.png</div>
        </div>
      </div>

      {/* Track Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Trayectoria de velocidad</h3>
          <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
            <div className="text-gray-500">Track visualization placeholder</div>
          </div>
          <Button onClick={() => onChartZoom("track")} variant="ghost" size="sm" className="mt-2">
            <ZoomIn className="w-4 h-4 mr-2" />
            Zoom
          </Button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Gif de velocidad (cicla)</h3>
          <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
            <div className="text-gray-500">GIF visualization placeholder</div>
          </div>
          <Button onClick={() => onChartZoom("gif")} variant="ghost" size="sm" className="mt-2">
            <ZoomIn className="w-4 h-4 mr-2" />
            Zoom
          </Button>
        </div>
      </div>
    </div>
  )
}
