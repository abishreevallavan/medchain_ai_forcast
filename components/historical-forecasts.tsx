"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Loader2, Calendar, MapPin, Pill, TrendingUp } from "lucide-react"
import { getForecasts, deleteForecast } from "@/lib/api"
import type { ForecastData } from "@/types/forecast"

interface HistoricalForecast extends ForecastData {
  _id: string
  createdAt: string
  updatedAt: string
}

export function HistoricalForecasts() {
  const [forecasts, setForecasts] = useState<HistoricalForecast[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadForecasts()
  }, [])

  const loadForecasts = async () => {
    try {
      setLoading(true)
      const data = await getForecasts()
      setForecasts(data)
      setError(null)
    } catch (err) {
      setError('Failed to load forecasts')
      console.error('Error loading forecasts:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteForecast(id)
      setForecasts(forecasts.filter(f => f._id !== id))
    } catch (err) {
      console.error('Error deleting forecast:', err)
    }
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

  if (loading) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white">Historical Forecasts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-white" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white">Historical Forecasts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-red-400">
            <p>{error}</p>
            <Button onClick={loadForecasts} className="mt-4">
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <TrendingUp className="h-5 w-5" />
          Historical Forecasts
        </CardTitle>
        <CardDescription className="text-gray-300">
          Previously generated forecasts stored in the database
        </CardDescription>
      </CardHeader>
      <CardContent>
        {forecasts.length === 0 ? (
          <div className="text-center py-8 text-gray-300">
            <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No historical forecasts found. Generate your first forecast to see it here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-300">
                Total forecasts: {forecasts.length}
              </p>
              <Button onClick={loadForecasts} variant="outline" size="sm">
                Refresh
              </Button>
            </div>
            
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-white">Medicine</TableHead>
                    <TableHead className="text-white">Region</TableHead>
                    <TableHead className="text-white">Period</TableHead>
                    <TableHead className="text-white">Risk Level</TableHead>
                    <TableHead className="text-white">Created</TableHead>
                    <TableHead className="text-white">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {forecasts.map((forecast) => (
                    <TableRow key={forecast._id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Pill className="h-4 w-4" />
                          <span className="text-white">{forecast.medicine}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span className="text-white">{forecast.region}</span>
                          <Badge variant={forecast.regionType === "urban" ? "default" : "secondary"}>
                            {forecast.regionType}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span className="text-white">
                            {forecast.period === "quarterly" ? "3 Months" : "12 Months"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getRiskColor(forecast.riskLevel)}>
                          {forecast.riskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-white">
                        {new Date(forecast.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(forecast._id)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
} 