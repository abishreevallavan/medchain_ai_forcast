"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, AlertTriangle, CheckCircle, MapPin } from "lucide-react"
import type { ForecastData } from "@/types/forecast"

interface ForecastResultsProps {
  data: ForecastData | null
  isLoading: boolean
}

export function ForecastResults({ data, isLoading }: ForecastResultsProps) {
  if (isLoading) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
        <CardHeader>
          <CardTitle>Generating Forecast...</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!data) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
        <CardHeader>
          <CardTitle>Forecast Results</CardTitle>
          <CardDescription>
            Select medicine, region, and period to generate AI-powered demand predictions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No forecast data available. Please generate a forecast first.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "default"
    }
  }

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case "high":
        return <AlertTriangle className="h-4 w-4" />
      case "medium":
        return <AlertTriangle className="h-4 w-4" />
      case "low":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const periodText = data.period === "quarterly" ? "3-Month" : "12-Month"

  return (
    <div className="space-y-6">
      {/* Forecast Overview */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-xl text-white">{periodText} Demand Forecast</CardTitle>
          <CardDescription className="flex items-center gap-4 text-gray-300">
            <span>
              Monthly predicted demand for {data.medicine} in {data.region}
            </span>
            <Badge variant={data.regionType === "urban" ? "default" : "secondary"}>{data.regionType} Areas</Badge>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.predictions}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} units`, "Predicted Demand"]} />
                <Bar dataKey="demand" fill="#3b82f6" name="Predicted Demand" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-lg text-white">Demand Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Medicine:</span>
                <span className="font-semibold text-white">{data.medicine}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Region:</span>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span className="font-semibold text-white">{data.region}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Peak Demand:</span>
                <span className="font-semibold text-white">
                  {Math.max(...data.predictions.map((p) => p.demand))} units
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Average Demand:</span>
                <span className="font-semibold text-white">
                  {Math.round(data.predictions.reduce((sum, p) => sum + p.demand, 0) / data.predictions.length)} units
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Region Type:</span>
                <Badge variant={data.regionType === "urban" ? "default" : "secondary"}>{data.regionType} area</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-lg text-white">AI Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.recommendations.map((rec, index) => (
                <Alert key={index}>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription className="text-sm">{rec}</AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
