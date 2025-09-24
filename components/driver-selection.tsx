"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, ArrowLeft } from "lucide-react"
import Logo from "@/components/logo"

interface DriverSelectionProps {
  onComplete: (data: { year: string; track: string; driver: string }) => void
  onBack: () => void
}

const years = ["2025", "2024", "2023", "2022", "2021"]
const tracks = [
  "Las Vegas Strip Circuit (Estados Unidos)",
  "Circuit de Barcelona-Catalunya (España)",
  "Silverstone Circuit (Reino Unido)",
  "São Paulo, Autódromo José Carlos Pace (Brasil)",
  "Circuit de Monaco (Mónaco)",
]
const drivers = ["Oscar Piastri", "Franco Colapinto", "Kimi Antonelli", "Max Verstappen"]

export default function DriverSelection({ onComplete, onBack }: DriverSelectionProps) {
  const [selectedYear, setSelectedYear] = useState("")
  const [selectedTrack, setSelectedTrack] = useState("")
  const [selectedDriver, setSelectedDriver] = useState("")
  const [showYears, setShowYears] = useState(false)
  const [showTracks, setShowTracks] = useState(false)
  const [showDrivers, setShowDrivers] = useState(false)

  const handleComplete = () => {
    if (selectedYear && selectedTrack && selectedDriver) {
      onComplete({
        year: selectedYear,
        track: selectedTrack,
        driver: selectedDriver,
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Button onClick={onBack} variant="ghost" className="mr-4">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex items-center">
          <Logo width={160} showLabel />
        </div>
      </div>

      <div className="flex gap-16">
        {/* Left Side - Dropdowns */}
        <div className="flex flex-col gap-8 w-80">
          {/* Year Selection */}
          <div className="relative">
            <Button
              onClick={() => setShowYears(!showYears)}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400 rounded-lg px-6 py-4 text-lg font-medium flex items-center justify-between"
            >
              {selectedYear || "Seleccionar Año"}
              <ChevronDown className="w-5 h-5" />
            </Button>
            {showYears && (
              <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10 mt-1">
                {years.map((year) => (
                  <button
                    key={year}
                    onClick={() => {
                      setSelectedYear(year)
                      setShowYears(false)
                    }}
                    className="w-full text-left px-6 py-3 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                  >
                    {year}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Track Selection */}
          <div className="relative">
            <Button
              onClick={() => setShowTracks(!showTracks)}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400 rounded-lg px-6 py-4 text-lg font-medium flex items-center justify-between"
            >
              {selectedTrack || "Seleccionar Pista"}
              <ChevronDown className="w-5 h-5" />
            </Button>
            {showTracks && (
              <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10 mt-1 max-h-60 overflow-y-auto">
                {tracks.map((track) => (
                  <button
                    key={track}
                    onClick={() => {
                      setSelectedTrack(track)
                      setShowTracks(false)
                    }}
                    className="w-full text-left px-6 py-3 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg text-sm"
                  >
                    {track}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Driver Selection */}
          <div className="relative">
            <Button
              onClick={() => setShowDrivers(!showDrivers)}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400 rounded-lg px-6 py-4 text-lg font-medium flex items-center justify-between"
            >
              {selectedDriver || "Seleccionar Corredor"}
              <ChevronDown className="w-5 h-5" />
            </Button>
            {showDrivers && (
              <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10 mt-1">
                {drivers.map((driver) => (
                  <button
                    key={driver}
                    onClick={() => {
                      setSelectedDriver(driver)
                      setShowDrivers(false)
                    }}
                    className="w-full text-left px-6 py-3 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                  >
                    {driver}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Continue Button */}
          {selectedYear && selectedTrack && selectedDriver && (
            <Button
              onClick={handleComplete}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-medium rounded-lg"
            >
              Continuar
            </Button>
          )}
        </div>

        {/* Right Side - Options List */}
        <div className="flex-1">
          <div className="grid gap-3">
            {[...years, ...tracks, ...drivers].map((item, index) => (
              <div
                key={index}
                className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium inline-block mr-2 mb-2"
              >
                A {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
