export interface ForecastData {
  medicine: string
  region: string
  period: string
  regionType: "urban" | "rural"
  predictions: Array<{
    month: string
    demand: number
    lowerBound: number
    upperBound: number
    threshold: number
  }>
  recommendations: string[]
  riskLevel: "low" | "medium" | "high"
}
