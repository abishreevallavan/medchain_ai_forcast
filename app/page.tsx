"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ForecastForm } from "@/components/forecast-form"
import { ForecastResults } from "@/components/forecast-results"
import { HistoricalData } from "@/components/historical-data"
import { SeasonalDemand } from "@/components/seasonal-demand"
import { HistoricalForecasts } from "@/components/historical-forecasts"
import type { ForecastData } from "@/types/forecast"

export default function MedChainForecasting() {
  const [forecastData, setForecastData] = useState<ForecastData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleForecastGenerated = (data: ForecastData) => {
    setForecastData(data)
  }

  const handleLoadingChange = (loading: boolean) => {
    setIsLoading(loading)
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
      }}
    >
      {/* Floating Pills Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large Pills */}
        <div className="absolute top-20 left-10 w-32 h-16 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full opacity-20 blur-sm transform rotate-45 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-25 blur-sm transform -rotate-12 animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-14 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 blur-sm transform rotate-12 animate-pulse delay-2000"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-25 blur-sm transform -rotate-45 animate-pulse delay-500"></div>
        <div className="absolute bottom-20 right-10 w-36 h-18 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-20 blur-sm transform rotate-30 animate-pulse delay-1500"></div>

        {/* Medium Pills */}
        <div className="absolute top-60 left-1/3 w-16 h-8 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full opacity-30 blur-sm transform rotate-60 animate-pulse delay-3000"></div>
        <div className="absolute bottom-40 left-20 w-20 h-10 bg-gradient-to-r from-violet-400 to-purple-500 rounded-full opacity-25 blur-sm transform -rotate-30 animate-pulse delay-2500"></div>
        <div className="absolute top-80 right-1/4 w-18 h-9 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-full opacity-30 blur-sm transform rotate-15 animate-pulse delay-4000"></div>

        {/* Small Pills */}
        <div className="absolute top-32 left-2/3 w-12 h-6 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full opacity-35 blur-sm transform -rotate-60 animate-pulse delay-1000"></div>
        <div className="absolute bottom-60 right-1/3 w-14 h-7 bg-gradient-to-r from-orange-400 to-red-500 rounded-full opacity-30 blur-sm transform rotate-45 animate-pulse delay-3500"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-bold text-white">MedChain AI Forecasting</h1>
            <p className="text-lg text-gray-300">
              Intelligent medicine demand prediction for optimized inventory distribution
            </p>
            <p className="text-sm text-gray-400">Secure • Transparent • Traceable</p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Forecast Form */}
            <div className="lg:col-span-1">
              <ForecastForm onForecastGenerated={handleForecastGenerated} onLoadingChange={handleLoadingChange} />
            </div>

            {/* Results and Analytics */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="forecast" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-sm">
                  <TabsTrigger
                    value="forecast"
                    className="text-white data-[state=active]:bg-white data-[state=active]:text-gray-900"
                  >
                    Forecast Results
                  </TabsTrigger>
                  <TabsTrigger
                    value="historical"
                    className="text-white data-[state=active]:bg-white data-[state=active]:text-gray-900"
                  >
                    Historical Data
                  </TabsTrigger>
                  <TabsTrigger
                    value="seasonal"
                    className="text-white data-[state=active]:bg-white data-[state=active]:text-gray-900"
                  >
                    Seasonal Demand
                  </TabsTrigger>
                  <TabsTrigger
                    value="database"
                    className="text-white data-[state=active]:bg-white data-[state=active]:text-gray-900"
                  >
                    Database
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="forecast">
                  <ForecastResults data={forecastData} isLoading={isLoading} />
                </TabsContent>

                <TabsContent value="historical">
                  <HistoricalData selectedMedicine={forecastData?.medicine} selectedRegion={forecastData?.region} />
                </TabsContent>

                <TabsContent value="seasonal">
                  <SeasonalDemand selectedMedicine={forecastData?.medicine} selectedRegion={forecastData?.region} />
                </TabsContent>

                <TabsContent value="database">
                  <HistoricalForecasts />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
