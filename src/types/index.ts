export interface User {
  id: string;
  name: string;
  farmLocation: string;
}

export interface FarmData {
  id: string;
  soilType: string;
  location: string;
  season: string;
  resources: string[];
  timestamp: string;
}

export interface CropRecommendation {
  id: string;
  cropName: string;
  confidence: number;
  reasons: string[];
  expectedYield: number;
  profitMargin: number;
  sustainabilityScore: number;
}

export interface YieldForecast {
  id: string;
  cropName: string;
  expectedYield: number;
  profitMargin: number;
  sustainabilityScore: number;
  marketPrice: number;
  riskFactors: string[];
}
