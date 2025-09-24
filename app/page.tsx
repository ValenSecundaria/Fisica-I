"use client"

import { useState, useEffect } from "react"
import LoadingScreen from "@/components/loading-screen"
import MainPage from "@/components/main-page"
import DriverSelection from "@/components/driver-selection"
import DriverAnalytics from "@/components/driver-analytics"
import DriverComparison from "@/components/driver-comparison"
import ComparisonInterface from "@/components/comparison-interface"
import ChartZoom from "@/components/chart-zoom"

export type Screen =
  | "loading"
  | "main"
  | "driver-selection"
  | "driver-analytics"
  | "driver-comparison"
  | "comparison-interface"
  | "chart-zoom"

export interface DriverSelectionData {
  year: string
  track: string
  driver: string
}

export interface ComparisonData {
  driver1: string
  driver2: string
  metric: string
}

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("loading")
  const [selectionData, setSelectionData] = useState<DriverSelectionData>({
    year: "",
    track: "",
    driver: "",
  })
  const [comparisonData, setComparisonData] = useState<ComparisonData>({
    driver1: "",
    driver2: "",
    metric: "",
  })
  const [zoomChart, setZoomChart] = useState<string>("")

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setCurrentScreen("main")
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleAnalyzeDriver = () => {
    setCurrentScreen("driver-selection")
  }

  const handleCompareDrivers = () => {
    setCurrentScreen("driver-comparison")
  }

  const handleSelectionComplete = (data: DriverSelectionData) => {
    setSelectionData(data)
    setCurrentScreen("driver-analytics")
  }

  const handleComparisonComplete = (data: ComparisonData) => {
    setComparisonData(data)
    setCurrentScreen("comparison-interface")
  }

  const handleChartZoom = (chartType: string) => {
    setZoomChart(chartType)
    setCurrentScreen("chart-zoom")
  }

  const handleBackToMain = () => {
    setCurrentScreen("main")
  }

  const handleBackToSelection = () => {
    setCurrentScreen("driver-selection")
  }

  const handleBackToAnalytics = () => {
    setCurrentScreen("driver-analytics")
  }

  const handleBackToComparison = () => {
    setCurrentScreen("driver-comparison")
  }

  const handleBackToComparisonInterface = () => {
    setCurrentScreen("comparison-interface")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {currentScreen === "loading" && <LoadingScreen />}
      {currentScreen === "main" && (
        <MainPage onAnalyzeDriver={handleAnalyzeDriver} onCompareDrivers={handleCompareDrivers} />
      )}
      {currentScreen === "driver-selection" && (
        <DriverSelection onComplete={handleSelectionComplete} onBack={handleBackToMain} />
      )}
      {currentScreen === "driver-analytics" && (
        <DriverAnalytics data={selectionData} onChartZoom={handleChartZoom} onBack={handleBackToSelection} />
      )}
      {currentScreen === "driver-comparison" && (
        <DriverComparison onComplete={handleComparisonComplete} onBack={handleBackToMain} />
      )}
      {currentScreen === "comparison-interface" && (
        <ComparisonInterface data={comparisonData} onBack={handleBackToComparison} />
      )}
      {currentScreen === "chart-zoom" && (
        <ChartZoom chartType={zoomChart} data={selectionData} onBack={handleBackToAnalytics} />
      )}
    </div>
  )
}
