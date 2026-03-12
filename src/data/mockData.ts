import type { Farm, CropPlan, MarketPrice, IrrigationSchedule, Supplier, Buyer, CropCalendarEntry, WeatherSummary } from '../types';

export const farms: Farm[] = [
  { id: 'F001', farmerName: 'Amina Juma', location: 'Tanga', farmSize: 2.5, irrigationType: 'solar-pump', soilType: 'loam', crops: ['tomatoes', 'onions', 'peppers'], registeredDate: '2025-06-15', status: 'active' },
  { id: 'F002', farmerName: 'Hassan Bakari', location: 'Tanga', farmSize: 1.8, irrigationType: 'drip', soilType: 'clay', crops: ['cabbage', 'spinach'], registeredDate: '2025-07-20', status: 'active' },
  { id: 'F003', farmerName: 'Fatuma Mwinyi', location: 'Kigoma', farmSize: 3.0, irrigationType: 'rain-fed', soilType: 'loam', crops: ['tomatoes', 'watermelon', 'okra'], registeredDate: '2025-05-10', status: 'active' },
  { id: 'F004', farmerName: 'Juma Abdallah', location: 'Mwanza', farmSize: 4.2, irrigationType: 'solar-pump', soilType: 'sandy', crops: ['onions', 'peppers', 'cabbage'], registeredDate: '2025-08-01', status: 'active' },
  { id: 'F005', farmerName: 'Mariam Salum', location: 'Tanga', farmSize: 1.5, irrigationType: 'drip', soilType: 'silt', crops: ['spinach', 'okra'], registeredDate: '2025-09-12', status: 'active' },
  { id: 'F006', farmerName: 'Saidi Omari', location: 'Kigoma', farmSize: 2.0, irrigationType: 'rain-fed', soilType: 'clay', crops: ['tomatoes', 'peppers'], registeredDate: '2025-04-22', status: 'active' },
  { id: 'F007', farmerName: 'Rehema Kileo', location: 'Tanga', farmSize: 3.5, irrigationType: 'solar-pump', soilType: 'loam', crops: ['watermelon', 'onions', 'cabbage'], registeredDate: '2025-10-05', status: 'active' },
  { id: 'F008', farmerName: 'Bakari Mhina', location: 'Mwanza', farmSize: 2.8, irrigationType: 'drip', soilType: 'loam', crops: ['tomatoes', 'spinach', 'peppers'], registeredDate: '2025-11-18', status: 'inactive' },
  { id: 'F009', farmerName: 'Zulfa Hamisi', location: 'Tanga', farmSize: 1.2, irrigationType: 'solar-pump', soilType: 'sandy', crops: ['okra', 'cabbage'], registeredDate: '2025-03-30', status: 'active' },
  { id: 'F010', farmerName: 'Mohamed Ally', location: 'Mwanza', farmSize: 5.0, irrigationType: 'rain-fed', soilType: 'clay', crops: ['watermelon', 'onions'], registeredDate: '2025-12-01', status: 'active' },
];

export const cropPlans: CropPlan[] = [
  { id: 'CP001', farmId: 'F001', crop: 'Tomatoes', plantingDate: '2026-01-15', harvestDate: '2026-04-15', acreage: 1.0, status: 'growing', costs: { seeds: 45000, fertilizer: 120000, pesticide: 35000, labor: 200000, irrigation: 50000, other: 15000 } },
  { id: 'CP002', farmId: 'F001', crop: 'Onions', plantingDate: '2026-02-01', harvestDate: '2026-05-20', acreage: 0.8, status: 'planted', costs: { seeds: 30000, fertilizer: 95000, pesticide: 25000, labor: 160000, irrigation: 40000, other: 10000 } },
  { id: 'CP003', farmId: 'F002', crop: 'Cabbage', plantingDate: '2026-01-20', harvestDate: '2026-04-10', acreage: 1.0, status: 'growing', costs: { seeds: 25000, fertilizer: 80000, pesticide: 30000, labor: 150000, irrigation: 35000, other: 12000 } },
  { id: 'CP004', farmId: 'F003', crop: 'Watermelon', plantingDate: '2025-12-10', harvestDate: '2026-03-10', acreage: 1.5, status: 'harvesting', costs: { seeds: 55000, fertilizer: 100000, pesticide: 20000, labor: 180000, irrigation: 0, other: 20000 } },
  { id: 'CP005', farmId: 'F004', crop: 'Peppers', plantingDate: '2026-01-05', harvestDate: '2026-04-25', acreage: 2.0, status: 'growing', costs: { seeds: 60000, fertilizer: 150000, pesticide: 45000, labor: 280000, irrigation: 70000, other: 18000 } },
  { id: 'CP006', farmId: 'F005', crop: 'Spinach', plantingDate: '2026-02-10', harvestDate: '2026-03-25', acreage: 0.8, status: 'planted', costs: { seeds: 15000, fertilizer: 60000, pesticide: 10000, labor: 100000, irrigation: 25000, other: 8000 } },
  { id: 'CP007', farmId: 'F007', crop: 'Onions', plantingDate: '2025-11-15', harvestDate: '2026-03-01', acreage: 1.5, status: 'completed', costs: { seeds: 40000, fertilizer: 110000, pesticide: 30000, labor: 220000, irrigation: 55000, other: 14000 } },
  { id: 'CP008', farmId: 'F009', crop: 'Okra', plantingDate: '2026-01-25', harvestDate: '2026-04-20', acreage: 0.6, status: 'planted', costs: { seeds: 20000, fertilizer: 50000, pesticide: 15000, labor: 90000, irrigation: 30000, other: 7000 } },
];

export const marketPrices: MarketPrice[] = [
  { id: 'MP001', crop: 'Tomatoes', market: 'Kariakoo Dar es Salaam', price: 2500, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 8.5 },
  { id: 'MP002', crop: 'Tomatoes', market: 'Tanga Central', price: 2200, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 5.2 },
  { id: 'MP003', crop: 'Tomatoes', market: 'Mwanza City', price: 2800, unit: 'TZS/kg', date: '2026-03-12', trend: 'stable', changePercent: 0.3 },
  { id: 'MP004', crop: 'Onions', market: 'Kariakoo Dar es Salaam', price: 3200, unit: 'TZS/kg', date: '2026-03-12', trend: 'down', changePercent: -3.1 },
  { id: 'MP005', crop: 'Onions', market: 'Tanga Central', price: 2900, unit: 'TZS/kg', date: '2026-03-12', trend: 'stable', changePercent: 1.0 },
  { id: 'MP006', crop: 'Onions', market: 'Mwanza City', price: 3500, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 6.4 },
  { id: 'MP007', crop: 'Peppers', market: 'Kariakoo Dar es Salaam', price: 4500, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 12.0 },
  { id: 'MP008', crop: 'Peppers', market: 'Tanga Central', price: 4000, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 7.8 },
  { id: 'MP009', crop: 'Peppers', market: 'Mwanza City', price: 4200, unit: 'TZS/kg', date: '2026-03-12', trend: 'stable', changePercent: 0.5 },
  { id: 'MP010', crop: 'Cabbage', market: 'Kariakoo Dar es Salaam', price: 1200, unit: 'TZS/kg', date: '2026-03-12', trend: 'down', changePercent: -5.0 },
  { id: 'MP011', crop: 'Cabbage', market: 'Tanga Central', price: 1000, unit: 'TZS/kg', date: '2026-03-12', trend: 'down', changePercent: -2.5 },
  { id: 'MP012', crop: 'Cabbage', market: 'Mwanza City', price: 1100, unit: 'TZS/kg', date: '2026-03-12', trend: 'stable', changePercent: 0.8 },
  { id: 'MP013', crop: 'Spinach', market: 'Kariakoo Dar es Salaam', price: 1800, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 4.2 },
  { id: 'MP014', crop: 'Spinach', market: 'Tanga Central', price: 1500, unit: 'TZS/kg', date: '2026-03-12', trend: 'stable', changePercent: 1.1 },
  { id: 'MP015', crop: 'Okra', market: 'Kariakoo Dar es Salaam', price: 3000, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 9.0 },
  { id: 'MP016', crop: 'Okra', market: 'Tanga Central', price: 2700, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 6.5 },
  { id: 'MP017', crop: 'Watermelon', market: 'Kariakoo Dar es Salaam', price: 800, unit: 'TZS/kg', date: '2026-03-12', trend: 'down', changePercent: -4.0 },
  { id: 'MP018', crop: 'Watermelon', market: 'Tanga Central', price: 600, unit: 'TZS/kg', date: '2026-03-12', trend: 'stable', changePercent: 0.2 },
  { id: 'MP019', crop: 'Watermelon', market: 'Mwanza City', price: 750, unit: 'TZS/kg', date: '2026-03-12', trend: 'up', changePercent: 3.0 },
];

export const priceHistory = [
  { month: 'Oct', Tomatoes: 2100, Onions: 3400, Peppers: 3800, Cabbage: 1400, Spinach: 1600 },
  { month: 'Nov', Tomatoes: 2300, Onions: 3300, Peppers: 4000, Cabbage: 1300, Spinach: 1650 },
  { month: 'Dec', Tomatoes: 2000, Onions: 3100, Peppers: 4100, Cabbage: 1250, Spinach: 1700 },
  { month: 'Jan', Tomatoes: 2200, Onions: 3000, Peppers: 4200, Cabbage: 1200, Spinach: 1750 },
  { month: 'Feb', Tomatoes: 2400, Onions: 3150, Peppers: 4400, Cabbage: 1150, Spinach: 1800 },
  { month: 'Mar', Tomatoes: 2500, Onions: 3200, Peppers: 4500, Cabbage: 1200, Spinach: 1800 },
];

export const irrigationSchedules: IrrigationSchedule[] = [
  { id: 'IS001', farmId: 'F001', crop: 'Tomatoes', method: 'drip', frequency: 'Twice daily', waterUsageLiters: 450, growthStage: 'flowering', nextScheduled: '2026-03-12T06:00', solarPumpStatus: 'online' },
  { id: 'IS002', farmId: 'F001', crop: 'Onions', method: 'drip', frequency: 'Daily', waterUsageLiters: 280, growthStage: 'vegetative', nextScheduled: '2026-03-12T07:00', solarPumpStatus: 'online' },
  { id: 'IS003', farmId: 'F002', crop: 'Cabbage', method: 'drip', frequency: 'Daily', waterUsageLiters: 320, growthStage: 'flowering', nextScheduled: '2026-03-12T06:30', solarPumpStatus: 'online' },
  { id: 'IS004', farmId: 'F004', crop: 'Peppers', method: 'drip', frequency: 'Twice daily', waterUsageLiters: 600, growthStage: 'fruiting', nextScheduled: '2026-03-12T05:30', solarPumpStatus: 'online' },
  { id: 'IS005', farmId: 'F005', crop: 'Spinach', method: 'drip', frequency: 'Daily', waterUsageLiters: 200, growthStage: 'seedling', nextScheduled: '2026-03-12T07:30', solarPumpStatus: 'maintenance' },
  { id: 'IS006', farmId: 'F007', crop: 'Watermelon', method: 'flood', frequency: 'Every 3 days', waterUsageLiters: 800, growthStage: 'maturity', nextScheduled: '2026-03-13T06:00', solarPumpStatus: 'online' },
  { id: 'IS007', farmId: 'F009', crop: 'Okra', method: 'drip', frequency: 'Daily', waterUsageLiters: 180, growthStage: 'seedling', nextScheduled: '2026-03-12T08:00', solarPumpStatus: 'offline' },
];

export const suppliers: Supplier[] = [
  { id: 'S001', name: 'TangaSeed Supplies', location: 'Tanga', products: ['seeds', 'fertilizer'], contact: '+255 754 123 456', email: 'info@tangaseed.co.tz', priceRange: 'TZS 10,000 - 500,000', rating: 4.5, verified: true },
  { id: 'S002', name: 'Kilimo Bora Inputs', location: 'Dar es Salaam', products: ['seeds', 'pesticide', 'tools'], contact: '+255 712 234 567', email: 'sales@kilimobora.co.tz', priceRange: 'TZS 5,000 - 800,000', rating: 4.8, verified: true },
  { id: 'S003', name: 'Mwanza Agri Center', location: 'Mwanza', products: ['fertilizer', 'tools', 'seeds'], contact: '+255 765 345 678', email: 'mwanza.agri@gmail.com', priceRange: 'TZS 8,000 - 600,000', rating: 4.2, verified: true },
  { id: 'S004', name: 'Solar Irrigation Ltd', location: 'Tanga', products: ['solar pumps', 'drip kits', 'pipes'], contact: '+255 789 456 789', email: 'info@solarirrig.co.tz', priceRange: 'TZS 200,000 - 5,000,000', rating: 4.7, verified: true },
  { id: 'S005', name: 'Kigoma Farm Supplies', location: 'Kigoma', products: ['seeds', 'fertilizer', 'pesticide'], contact: '+255 743 567 890', email: 'kigomafarm@yahoo.com', priceRange: 'TZS 7,000 - 400,000', rating: 3.9, verified: false },
  { id: 'S006', name: 'East Africa Seeds Co.', location: 'Dar es Salaam', products: ['seeds', 'seedlings'], contact: '+255 756 678 901', email: 'orders@easeedco.com', priceRange: 'TZS 3,000 - 250,000', rating: 4.6, verified: true },
  { id: 'S007', name: 'Bayer CropScience TZ', location: 'Dar es Salaam', products: ['pesticide', 'herbicide', 'fungicide'], contact: '+255 722 789 012', email: 'tz@bayer.com', priceRange: 'TZS 15,000 - 1,200,000', rating: 4.9, verified: true },
  { id: 'S008', name: 'Yara Tanzania', location: 'Dar es Salaam', products: ['fertilizer'], contact: '+255 718 890 123', email: 'info@yara.tz', priceRange: 'TZS 50,000 - 2,000,000', rating: 4.8, verified: true },
];

export const buyers: Buyer[] = [
  { id: 'B001', name: 'FreshMart Supermarkets', preferredCrops: ['tomatoes', 'peppers', 'cabbage'], volumeKg: 5000, pricePerKg: 2800, location: 'Dar es Salaam', contact: '+255 222 123 456', status: 'active' },
  { id: 'B002', name: 'Tanga Hotel Consortium', preferredCrops: ['tomatoes', 'onions', 'spinach', 'peppers'], volumeKg: 2000, pricePerKg: 3000, location: 'Tanga', contact: '+255 272 234 567', status: 'active' },
  { id: 'B003', name: 'Mama Lishe Cooperative', preferredCrops: ['tomatoes', 'onions', 'cabbage'], volumeKg: 800, pricePerKg: 2200, location: 'Tanga', contact: '+255 754 345 678', status: 'active' },
  { id: 'B004', name: 'Lake Zone Traders', preferredCrops: ['watermelon', 'onions', 'peppers'], volumeKg: 10000, pricePerKg: 2500, location: 'Mwanza', contact: '+255 282 456 789', status: 'active' },
  { id: 'B005', name: 'ExportFresh Ltd', preferredCrops: ['okra', 'peppers', 'spinach'], volumeKg: 3000, pricePerKg: 4500, location: 'Dar es Salaam', contact: '+255 222 567 890', status: 'pending' },
  { id: 'B006', name: 'Aga Khan Hospital Kitchen', preferredCrops: ['spinach', 'cabbage', 'tomatoes'], volumeKg: 500, pricePerKg: 3200, location: 'Dar es Salaam', contact: '+255 222 678 901', status: 'active' },
  { id: 'B007', name: 'Zanzibar Produce Buyers', preferredCrops: ['onions', 'tomatoes', 'watermelon'], volumeKg: 8000, pricePerKg: 2600, location: 'Zanzibar', contact: '+255 242 789 012', status: 'active' },
];

export const cropCalendar: CropCalendarEntry[] = [
  { crop: 'Tomatoes', plantingMonths: [1, 2, 3, 7, 8, 9], harvestMonths: [4, 5, 6, 10, 11, 12], daysToHarvest: 90, yieldPerAcre: 8000, pricePerKg: 2500 },
  { crop: 'Onions', plantingMonths: [3, 4, 5, 9, 10], harvestMonths: [7, 8, 9, 1, 2], daysToHarvest: 120, yieldPerAcre: 6000, pricePerKg: 3200 },
  { crop: 'Peppers', plantingMonths: [1, 2, 8, 9], harvestMonths: [4, 5, 11, 12], daysToHarvest: 100, yieldPerAcre: 5000, pricePerKg: 4500 },
  { crop: 'Cabbage', plantingMonths: [1, 2, 3, 6, 7, 8], harvestMonths: [3, 4, 5, 8, 9, 10], daysToHarvest: 80, yieldPerAcre: 12000, pricePerKg: 1200 },
  { crop: 'Spinach', plantingMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], harvestMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], daysToHarvest: 45, yieldPerAcre: 4000, pricePerKg: 1800 },
  { crop: 'Okra', plantingMonths: [1, 2, 9, 10], harvestMonths: [3, 4, 11, 12], daysToHarvest: 60, yieldPerAcre: 3500, pricePerKg: 3000 },
  { crop: 'Watermelon', plantingMonths: [10, 11, 12, 1], harvestMonths: [1, 2, 3, 4], daysToHarvest: 85, yieldPerAcre: 15000, pricePerKg: 800 },
];

export const weatherData: WeatherSummary[] = [
  { location: 'Tanga', temperature: 31, humidity: 78, condition: 'Partly Cloudy', rainfall: 12, forecast: 'Light rain expected tomorrow' },
  { location: 'Kigoma', temperature: 28, humidity: 65, condition: 'Sunny', rainfall: 0, forecast: 'Clear skies for next 3 days' },
  { location: 'Mwanza', temperature: 29, humidity: 70, condition: 'Overcast', rainfall: 5, forecast: 'Scattered showers this weekend' },
];

export const dashboardStats = {
  totalFarms: 10,
  activeCropCycles: 7,
  totalAcreage: 27.5,
  avgYieldIncrease: 48,
  farmersUsingIrrigation: 7,
  marketAlerts: 4,
};

export const monthlyRevenue = [
  { month: 'Oct', revenue: 4200000, costs: 2800000 },
  { month: 'Nov', revenue: 5100000, costs: 3200000 },
  { month: 'Dec', revenue: 3800000, costs: 2500000 },
  { month: 'Jan', revenue: 6200000, costs: 3800000 },
  { month: 'Feb', revenue: 7500000, costs: 4200000 },
  { month: 'Mar', revenue: 8100000, costs: 4500000 },
];

export const cropDistribution = [
  { name: 'Tomatoes', value: 28, color: '#ef4444' },
  { name: 'Onions', value: 20, color: '#a855f7' },
  { name: 'Peppers', value: 15, color: '#22c55e' },
  { name: 'Cabbage', value: 14, color: '#3b82f6' },
  { name: 'Spinach', value: 10, color: '#14b8a6' },
  { name: 'Okra', value: 7, color: '#f59e0b' },
  { name: 'Watermelon', value: 6, color: '#ec4899' },
];

export const irrigationComparison = [
  { method: 'Drip Irrigation', waterUsage: 450, yieldIncrease: 95, costPerAcre: 850000, efficiency: 92 },
  { method: 'Flood Irrigation', waterUsage: 1200, yieldIncrease: 40, costPerAcre: 350000, efficiency: 45 },
  { method: 'Sprinkler', waterUsage: 750, yieldIncrease: 65, costPerAcre: 600000, efficiency: 70 },
  { method: 'Rain-fed', waterUsage: 0, yieldIncrease: 0, costPerAcre: 0, efficiency: 30 },
];
