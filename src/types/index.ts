export interface Farm {
  id: string;
  farmerName: string;
  location: 'Tanga' | 'Kigoma' | 'Mwanza';
  farmSize: number;
  irrigationType: 'rain-fed' | 'drip' | 'solar-pump';
  soilType: 'clay' | 'loam' | 'sandy' | 'silt';
  crops: string[];
  registeredDate: string;
  status: 'active' | 'inactive';
}

export interface CropPlan {
  id: string;
  farmId: string;
  crop: string;
  plantingDate: string;
  harvestDate: string;
  acreage: number;
  status: 'planned' | 'planted' | 'growing' | 'harvesting' | 'completed';
  costs: CropCosts;
}

export interface CropCosts {
  seeds: number;
  fertilizer: number;
  pesticide: number;
  labor: number;
  irrigation: number;
  other: number;
}

export interface MarketPrice {
  id: string;
  crop: string;
  market: string;
  price: number;
  unit: string;
  date: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
}

export interface IrrigationSchedule {
  id: string;
  farmId: string;
  crop: string;
  method: 'drip' | 'flood' | 'sprinkler';
  frequency: string;
  waterUsageLiters: number;
  growthStage: 'seedling' | 'vegetative' | 'flowering' | 'fruiting' | 'maturity';
  nextScheduled: string;
  solarPumpStatus: 'online' | 'offline' | 'maintenance';
}

export interface Supplier {
  id: string;
  name: string;
  location: string;
  products: string[];
  contact: string;
  email: string;
  priceRange: string;
  rating: number;
  verified: boolean;
}

export interface Buyer {
  id: string;
  name: string;
  preferredCrops: string[];
  volumeKg: number;
  pricePerKg: number;
  location: string;
  contact: string;
  status: 'active' | 'pending' | 'completed';
}

export interface CropCalendarEntry {
  crop: string;
  plantingMonths: number[];
  harvestMonths: number[];
  daysToHarvest: number;
  yieldPerAcre: number;
  pricePerKg: number;
}

export interface WeatherSummary {
  location: string;
  temperature: number;
  humidity: number;
  condition: string;
  rainfall: number;
  forecast: string;
}
