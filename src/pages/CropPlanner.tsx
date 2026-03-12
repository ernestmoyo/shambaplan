import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CalendarDays, Sprout, Calculator } from 'lucide-react';
import { cropCalendar } from '../data/mockData';
import { useStore } from '../store/useStore';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function CropPlanner() {
  const cropPlans = useStore((s) => s.cropPlans);
  const [selectedCrop, setSelectedCrop] = useState('Tomatoes');
  const [acreage, setAcreage] = useState(1);

  const cropInfo = cropCalendar.find((c) => c.crop === selectedCrop)!;

  const costDefaults: Record<string, { seeds: number; fertilizer: number; pesticide: number; labor: number; irrigation: number }> = {
    Tomatoes: { seeds: 45000, fertilizer: 120000, pesticide: 35000, labor: 200000, irrigation: 50000 },
    Onions: { seeds: 30000, fertilizer: 95000, pesticide: 25000, labor: 160000, irrigation: 40000 },
    Peppers: { seeds: 60000, fertilizer: 150000, pesticide: 45000, labor: 280000, irrigation: 70000 },
    Cabbage: { seeds: 25000, fertilizer: 80000, pesticide: 30000, labor: 150000, irrigation: 35000 },
    Spinach: { seeds: 15000, fertilizer: 60000, pesticide: 10000, labor: 100000, irrigation: 25000 },
    Okra: { seeds: 20000, fertilizer: 50000, pesticide: 15000, labor: 90000, irrigation: 30000 },
    Watermelon: { seeds: 55000, fertilizer: 100000, pesticide: 20000, labor: 180000, irrigation: 45000 },
  };

  const costs = costDefaults[selectedCrop] || costDefaults.Tomatoes;
  const totalCost = Object.values(costs).reduce((a, b) => a + b, 0) * acreage;
  const expectedRevenue = cropInfo.yieldPerAcre * acreage * cropInfo.pricePerKg;
  const profit = expectedRevenue - totalCost;

  const costBreakdown = [
    { name: 'Seeds', cost: costs.seeds * acreage },
    { name: 'Fertilizer', cost: costs.fertilizer * acreage },
    { name: 'Pesticide', cost: costs.pesticide * acreage },
    { name: 'Labor', cost: costs.labor * acreage },
    { name: 'Irrigation', cost: costs.irrigation * acreage },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Crop Planner</h1>
        <p className="text-sm text-gray-500">Plan planting seasons and calculate input costs</p>
      </div>

      {/* Crop Calendar */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
        <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <CalendarDays size={18} /> Crop Calendar — Planting & Harvest Windows
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-green-50">
                <th className="text-left px-3 py-2 font-semibold text-gray-600 sticky left-0 bg-green-50">Crop</th>
                {months.map((m) => (
                  <th key={m} className="px-2 py-2 text-center font-medium text-gray-500 text-xs">{m}</th>
                ))}
                <th className="px-3 py-2 text-center font-semibold text-gray-600">Days</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {cropCalendar.map((crop) => (
                <tr key={crop.crop} className="hover:bg-green-50/50">
                  <td className="px-3 py-2.5 font-medium text-gray-700 sticky left-0 bg-white">{crop.crop}</td>
                  {months.map((_, i) => {
                    const isPlanting = crop.plantingMonths.includes(i + 1);
                    const isHarvest = crop.harvestMonths.includes(i + 1);
                    return (
                      <td key={i} className="px-1 py-2.5 text-center">
                        {isPlanting && isHarvest ? (
                          <div className="w-6 h-6 mx-auto rounded bg-gradient-to-r from-green-400 to-harvest-400" title="Plant & Harvest" />
                        ) : isPlanting ? (
                          <div className="w-6 h-6 mx-auto rounded bg-green-400" title="Planting" />
                        ) : isHarvest ? (
                          <div className="w-6 h-6 mx-auto rounded bg-harvest-400" title="Harvest" />
                        ) : (
                          <div className="w-6 h-6 mx-auto rounded bg-gray-100" />
                        )}
                      </td>
                    );
                  })}
                  <td className="px-3 py-2.5 text-center text-gray-600 font-medium">{crop.daysToHarvest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-6 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-400" /> Planting</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-harvest-400" /> Harvesting</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-gradient-to-r from-green-400 to-harvest-400" /> Both</span>
        </div>
      </div>

      {/* Active Plans */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
        <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Sprout size={18} /> Active Crop Plans
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {cropPlans.filter((p) => p.status !== 'completed').map((p) => (
            <div key={p.id} className="border border-green-100 rounded-lg p-4 hover:shadow-sm transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-gray-700">{p.crop}</h4>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  p.status === 'growing' ? 'bg-green-100 text-green-700' :
                  p.status === 'planted' ? 'bg-blue-100 text-blue-700' :
                  p.status === 'harvesting' ? 'bg-harvest-100 text-harvest-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {p.status}
                </span>
              </div>
              <p className="text-xs text-gray-500">Planted: {p.plantingDate}</p>
              <p className="text-xs text-gray-500">Harvest: {p.harvestDate}</p>
              <p className="text-xs text-gray-500">{p.acreage} acres</p>
              <p className="text-xs font-medium text-earth-600 mt-1">
                Cost: TZS {Object.values(p.costs).reduce((a, b) => a + b, 0).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Input Cost Calculator */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
        <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Calculator size={18} /> Input Cost Calculator
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Crop</label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
              >
                {cropCalendar.map((c) => (
                  <option key={c.crop} value={c.crop}>{c.crop}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Acreage</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={acreage}
                onChange={(e) => setAcreage(Number(e.target.value) || 0.1)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>
            <div className="space-y-2 pt-2">
              {costBreakdown.map((c) => (
                <div key={c.name} className="flex justify-between text-sm">
                  <span className="text-gray-600">{c.name}</span>
                  <span className="font-medium text-gray-700">TZS {c.cost.toLocaleString()}</span>
                </div>
              ))}
              <hr className="my-2" />
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700">Total Input Cost</span>
                <span className="text-red-600">TZS {totalCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700">Expected Revenue</span>
                <span className="text-green-600">TZS {expectedRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-700">Projected Profit</span>
                <span className={profit >= 0 ? 'text-green-600' : 'text-red-600'}>TZS {profit.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={costBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(v) => `TZS ${Number(v).toLocaleString()}`} />
                <Bar dataKey="cost" fill="#16a34a" radius={[4, 4, 0, 0]} name="Cost (TZS)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
