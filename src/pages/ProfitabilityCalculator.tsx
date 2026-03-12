import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell,
  ComposedChart, Line,
} from 'recharts';
import { Calculator, TrendingUp, DollarSign, PieChart as PieIcon } from 'lucide-react';
// cropCalendar available for future use

interface CropEcon {
  crop: string;
  acreage: number;
  yieldPerAcre: number;
  pricePerKg: number;
  seedCost: number;
  fertCost: number;
  pestCost: number;
  laborCost: number;
  irrigCost: number;
  otherCost: number;
}

const defaultCrops: CropEcon[] = [
  { crop: 'Tomatoes', acreage: 1, yieldPerAcre: 8000, pricePerKg: 2500, seedCost: 45000, fertCost: 120000, pestCost: 35000, laborCost: 200000, irrigCost: 50000, otherCost: 15000 },
  { crop: 'Onions', acreage: 1, yieldPerAcre: 6000, pricePerKg: 3200, seedCost: 30000, fertCost: 95000, pestCost: 25000, laborCost: 160000, irrigCost: 40000, otherCost: 10000 },
  { crop: 'Peppers', acreage: 1, yieldPerAcre: 5000, pricePerKg: 4500, seedCost: 60000, fertCost: 150000, pestCost: 45000, laborCost: 280000, irrigCost: 70000, otherCost: 18000 },
  { crop: 'Cabbage', acreage: 1, yieldPerAcre: 12000, pricePerKg: 1200, seedCost: 25000, fertCost: 80000, pestCost: 30000, laborCost: 150000, irrigCost: 35000, otherCost: 12000 },
  { crop: 'Spinach', acreage: 1, yieldPerAcre: 4000, pricePerKg: 1800, seedCost: 15000, fertCost: 60000, pestCost: 10000, laborCost: 100000, irrigCost: 25000, otherCost: 8000 },
  { crop: 'Okra', acreage: 1, yieldPerAcre: 3500, pricePerKg: 3000, seedCost: 20000, fertCost: 50000, pestCost: 15000, laborCost: 90000, irrigCost: 30000, otherCost: 7000 },
  { crop: 'Watermelon', acreage: 1, yieldPerAcre: 15000, pricePerKg: 800, seedCost: 55000, fertCost: 100000, pestCost: 20000, laborCost: 180000, irrigCost: 45000, otherCost: 20000 },
];

export default function ProfitabilityCalculator() {
  const [crops, setCrops] = useState<CropEcon[]>(defaultCrops);
  const [selectedCrop, setSelectedCrop] = useState(0);

  const computeEcon = (c: CropEcon) => {
    const totalCost = (c.seedCost + c.fertCost + c.pestCost + c.laborCost + c.irrigCost + c.otherCost) * c.acreage;
    const revenue = c.yieldPerAcre * c.acreage * c.pricePerKg;
    const profit = revenue - totalCost;
    const roi = totalCost > 0 ? ((profit / totalCost) * 100) : 0;
    const breakeven = c.pricePerKg > 0 ? totalCost / (c.yieldPerAcre * c.acreage) : 0;
    return { totalCost, revenue, profit, roi, breakeven };
  };

  const comparisonData = crops.map((c) => {
    const e = computeEcon(c);
    return {
      crop: c.crop,
      revenue: e.revenue,
      costs: e.totalCost,
      profit: e.profit,
      roi: Math.round(e.roi),
    };
  });

  const current = crops[selectedCrop];
  const currentEcon = computeEcon(current);

  const updateField = (field: keyof CropEcon, value: number) => {
    const updated = [...crops];
    (updated[selectedCrop] as unknown as Record<string, unknown>)[field] = value;
    setCrops(updated);
  };

  const barColors = ['#ef4444', '#a855f7', '#22c55e', '#3b82f6', '#14b8a6', '#f59e0b', '#ec4899'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Profitability Calculator</h1>
        <p className="text-sm text-gray-500">Full farm economics: ROI per crop per acre, break-even analysis</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign size={16} className="text-green-600" />
            <span className="text-sm text-gray-500">Total Revenue</span>
          </div>
          <p className="text-xl font-bold text-green-600">
            TZS {comparisonData.reduce((a, c) => a + c.revenue, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4">
          <div className="flex items-center gap-2 mb-1">
            <PieIcon size={16} className="text-red-500" />
            <span className="text-sm text-gray-500">Total Costs</span>
          </div>
          <p className="text-xl font-bold text-red-500">
            TZS {comparisonData.reduce((a, c) => a + c.costs, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={16} className="text-green-600" />
            <span className="text-sm text-gray-500">Total Profit</span>
          </div>
          <p className={`text-xl font-bold ${comparisonData.reduce((a, c) => a + c.profit, 0) >= 0 ? 'text-green-600' : 'text-red-500'}`}>
            TZS {comparisonData.reduce((a, c) => a + c.profit, 0).toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Calculator size={16} className="text-earth-500" />
            <span className="text-sm text-gray-500">Best ROI</span>
          </div>
          <p className="text-xl font-bold text-earth-600">
            {Math.max(...comparisonData.map((c) => c.roi))}% ({comparisonData.sort((a, b) => b.roi - a.roi)[0]?.crop})
          </p>
        </div>
      </div>

      {/* Comparison Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
        <h3 className="font-semibold text-gray-700 mb-4">Revenue vs Costs by Crop (per acre)</h3>
        <ResponsiveContainer width="100%" height={320}>
          <ComposedChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="crop" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
            <Tooltip formatter={(v) => `TZS ${Number(v).toLocaleString()}`} />
            <Legend />
            <Bar dataKey="revenue" name="Revenue" radius={[3, 3, 0, 0]}>
              {comparisonData.map((_, i) => (
                <Cell key={i} fill={barColors[i % barColors.length]} fillOpacity={0.7} />
              ))}
            </Bar>
            <Bar dataKey="costs" name="Costs" fill="#94a3b8" radius={[3, 3, 0, 0]} />
            <Line type="monotone" dataKey="profit" name="Profit" stroke="#16a34a" strokeWidth={2} dot={{ r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* ROI Comparison */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
        <h3 className="font-semibold text-gray-700 mb-4">ROI Comparison (%)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={comparisonData.sort((a, b) => b.roi - a.roi)} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis dataKey="crop" type="category" tick={{ fontSize: 11 }} width={80} />
            <Tooltip formatter={(v) => `${v}%`} />
            <Bar dataKey="roi" name="ROI %" radius={[0, 4, 4, 0]}>
              {comparisonData.map((entry, i) => (
                <Cell key={i} fill={entry.roi >= 100 ? '#16a34a' : entry.roi >= 50 ? '#f59e0b' : '#ef4444'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Calculator */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
        <h3 className="font-semibold text-gray-700 mb-4">Detailed Crop Economics Calculator</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {crops.map((c, i) => (
            <button
              key={c.crop}
              onClick={() => setSelectedCrop(i)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                selectedCrop === i
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-green-50'
              }`}
            >
              {c.crop}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-medium text-gray-700">Adjust Parameters for {current.crop}</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Acreage</label>
                <input type="number" step="0.1" min="0.1" value={current.acreage}
                  onChange={(e) => updateField('acreage', Number(e.target.value) || 0.1)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Yield/Acre (kg)</label>
                <input type="number" value={current.yieldPerAcre}
                  onChange={(e) => updateField('yieldPerAcre', Number(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Price/kg (TZS)</label>
                <input type="number" value={current.pricePerKg}
                  onChange={(e) => updateField('pricePerKg', Number(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Seeds (TZS)</label>
                <input type="number" value={current.seedCost}
                  onChange={(e) => updateField('seedCost', Number(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Fertilizer (TZS)</label>
                <input type="number" value={current.fertCost}
                  onChange={(e) => updateField('fertCost', Number(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Pesticide (TZS)</label>
                <input type="number" value={current.pestCost}
                  onChange={(e) => updateField('pestCost', Number(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Labor (TZS)</label>
                <input type="number" value={current.laborCost}
                  onChange={(e) => updateField('laborCost', Number(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Irrigation (TZS)</label>
                <input type="number" value={current.irrigCost}
                  onChange={(e) => updateField('irrigCost', Number(e.target.value) || 0)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-gray-700">Results for {current.crop}</h4>
            <div className="bg-green-50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Input Cost</span>
                <span className="font-bold text-red-600">TZS {currentEcon.totalCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Expected Revenue</span>
                <span className="font-bold text-green-600">TZS {currentEcon.revenue.toLocaleString()}</span>
              </div>
              <hr />
              <div className="flex justify-between text-sm">
                <span className="text-gray-700 font-medium">Net Profit</span>
                <span className={`font-bold text-lg ${currentEcon.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  TZS {currentEcon.profit.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">ROI</span>
                <span className={`font-bold ${currentEcon.roi >= 50 ? 'text-green-600' : 'text-red-500'}`}>
                  {currentEcon.roi.toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Break-even Price</span>
                <span className="font-bold text-earth-600">TZS {Math.round(currentEcon.breakeven).toLocaleString()}/kg</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Profit per Acre</span>
                <span className={`font-bold ${currentEcon.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  TZS {Math.round(currentEcon.profit / current.acreage).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="bg-earth-50 rounded-lg p-4">
              <h5 className="text-sm font-medium text-earth-700 mb-2">Key Insight</h5>
              <p className="text-xs text-earth-600">
                {currentEcon.roi >= 100
                  ? `${current.crop} delivers excellent returns at ${currentEcon.roi.toFixed(0)}% ROI. Consider expanding acreage and using drip irrigation to maximize yield.`
                  : currentEcon.roi >= 50
                  ? `${current.crop} offers good profitability. Focus on reducing input costs and timing your harvest to capture peak market prices.`
                  : `${current.crop} has moderate returns. Consider switching to higher-value crops or reducing costs through cooperative bulk purchasing.`
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
