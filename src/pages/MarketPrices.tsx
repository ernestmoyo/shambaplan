import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Minus, AlertCircle } from 'lucide-react';
import { marketPrices, priceHistory } from '../data/mockData';

const crops = ['All', 'Tomatoes', 'Onions', 'Peppers', 'Cabbage', 'Spinach', 'Okra', 'Watermelon'];
const lineColors: Record<string, string> = {
  Tomatoes: '#ef4444', Onions: '#a855f7', Peppers: '#22c55e', Cabbage: '#3b82f6', Spinach: '#14b8a6',
};

export default function MarketPrices() {
  const [selectedCrop, setSelectedCrop] = useState('All');

  const filtered = selectedCrop === 'All'
    ? marketPrices
    : marketPrices.filter((p) => p.crop === selectedCrop);

  const bestSell = [...marketPrices].sort((a, b) => b.changePercent - a.changePercent).slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Market Prices</h1>
        <p className="text-sm text-gray-500">Track crop prices across Kariakoo, Tanga Central, and Mwanza City markets</p>
      </div>

      {/* Best Time to Sell */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-5 text-white">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <AlertCircle size={18} /> Best Time to Sell
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {bestSell.map((p) => (
            <div key={p.id} className="bg-white/10 backdrop-blur rounded-lg p-3">
              <p className="font-bold">{p.crop}</p>
              <p className="text-sm opacity-90">{p.market}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-lg font-bold">TZS {p.price.toLocaleString()}/kg</span>
                <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded">+{p.changePercent}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {crops.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCrop(c)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              selectedCrop === c
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Price Table */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-green-50">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Crop</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Market</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Price</th>
                <th className="text-center px-4 py-3 font-semibold text-gray-600">Trend</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Change</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-green-50/50">
                  <td className="px-4 py-3 font-medium text-gray-700">{p.crop}</td>
                  <td className="px-4 py-3 text-gray-600">{p.market}</td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-800">TZS {p.price.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center">
                    {p.trend === 'up' ? <TrendingUp size={16} className="inline text-green-500" /> :
                     p.trend === 'down' ? <TrendingDown size={16} className="inline text-red-500" /> :
                     <Minus size={16} className="inline text-gray-400" />}
                  </td>
                  <td className={`px-4 py-3 text-right font-medium ${
                    p.changePercent > 0 ? 'text-green-600' : p.changePercent < 0 ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {p.changePercent > 0 ? '+' : ''}{p.changePercent}%
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Price Trends Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
        <h3 className="font-semibold text-gray-700 mb-4">Price Trends (TZS/kg) — Last 6 Months</h3>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={priceHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => `TZS ${Number(v).toLocaleString()}`} />
            <Legend />
            {Object.entries(lineColors).map(([crop, color]) => (
              <Line key={crop} type="monotone" dataKey={crop} stroke={color} strokeWidth={2} dot={{ r: 3 }} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
