import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Droplets, Sun, Zap, AlertTriangle, Clock, Settings } from 'lucide-react';
import { irrigationSchedules, irrigationComparison } from '../data/mockData';
import { useStore } from '../store/useStore';

export default function IrrigationManager() {
  const farms = useStore((s) => s.farms);
  const [selectedFarm, setSelectedFarm] = useState('all');

  const schedules = selectedFarm === 'all'
    ? irrigationSchedules
    : irrigationSchedules.filter((s) => s.farmId === selectedFarm);

  const totalWater = schedules.reduce((a, s) => a + s.waterUsageLiters, 0);
  const onlinePumps = schedules.filter((s) => s.solarPumpStatus === 'online').length;
  const offlinePumps = schedules.filter((s) => s.solarPumpStatus === 'offline').length;
  const maintenancePumps = schedules.filter((s) => s.solarPumpStatus === 'maintenance').length;

  const radarData = irrigationComparison.map((ic) => ({
    method: ic.method,
    efficiency: ic.efficiency,
    yieldIncrease: ic.yieldIncrease,
  }));

  const stageColor = (stage: string) => {
    switch (stage) {
      case 'seedling': return 'bg-lime-100 text-lime-700';
      case 'vegetative': return 'bg-green-100 text-green-700';
      case 'flowering': return 'bg-purple-100 text-purple-700';
      case 'fruiting': return 'bg-orange-100 text-orange-700';
      case 'maturity': return 'bg-amber-100 text-amber-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const pumpColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-700';
      case 'offline': return 'bg-red-100 text-red-700';
      case 'maintenance': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Irrigation Manager</h1>
        <p className="text-sm text-gray-500">Schedule irrigation, track water usage, and monitor solar pump status</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-500 text-white"><Droplets size={20} /></div>
          <div>
            <p className="text-sm text-gray-500">Daily Water Usage</p>
            <p className="text-xl font-bold text-gray-800">{totalWater.toLocaleString()} L</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-green-500 text-white"><Zap size={20} /></div>
          <div>
            <p className="text-sm text-gray-500">Pumps Online</p>
            <p className="text-xl font-bold text-green-600">{onlinePumps}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-yellow-500 text-white"><Settings size={20} /></div>
          <div>
            <p className="text-sm text-gray-500">Maintenance</p>
            <p className="text-xl font-bold text-yellow-600">{maintenancePumps}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-red-500 text-white"><AlertTriangle size={20} /></div>
          <div>
            <p className="text-sm text-gray-500">Offline</p>
            <p className="text-xl font-bold text-red-600">{offlinePumps}</p>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div>
        <select
          value={selectedFarm}
          onChange={(e) => setSelectedFarm(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
        >
          <option value="all">All Farms</option>
          {farms.filter((f) => f.irrigationType !== 'rain-fed').map((f) => (
            <option key={f.id} value={f.id}>{f.farmerName} — {f.location}</option>
          ))}
        </select>
      </div>

      {/* Schedule Table */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 overflow-hidden">
        <div className="px-5 py-3 border-b border-green-100">
          <h3 className="font-semibold text-gray-700 flex items-center gap-2"><Clock size={16} /> Irrigation Schedule</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-green-50">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Crop</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Method</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Frequency</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Water (L)</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Growth Stage</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Next Run</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Pump</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {schedules.map((s) => (
                <tr key={s.id} className="hover:bg-green-50/50">
                  <td className="px-4 py-3 font-medium text-gray-700">{s.crop}</td>
                  <td className="px-4 py-3 capitalize text-gray-600">{s.method}</td>
                  <td className="px-4 py-3 text-gray-600">{s.frequency}</td>
                  <td className="px-4 py-3 text-right font-medium text-blue-600">{s.waterUsageLiters}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${stageColor(s.growthStage)}`}>
                      {s.growthStage}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">{new Date(s.nextScheduled).toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${pumpColor(s.solarPumpStatus)}`}>
                      {s.solarPumpStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Drip vs Flood Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={irrigationComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="method" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="waterUsage" fill="#3b82f6" name="Water (L/day)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="efficiency" fill="#22c55e" name="Efficiency (%)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Efficiency & Yield Radar</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="method" tick={{ fontSize: 10 }} />
              <PolarRadiusAxis tick={{ fontSize: 10 }} />
              <Radar name="Efficiency" dataKey="efficiency" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} />
              <Radar name="Yield +" dataKey="yieldIncrease" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Solar Pump Simulation */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
        <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Sun size={18} className="text-yellow-500" /> Solar Pump Status Simulation
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {irrigationSchedules.map((s) => {
            const farm = farms.find((f) => f.id === s.farmId);
            return (
              <div key={s.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium text-gray-700">{farm?.farmerName || s.farmId}</p>
                    <p className="text-xs text-gray-500">{s.crop} — {farm?.location}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${
                    s.solarPumpStatus === 'online' ? 'bg-green-500 animate-pulse' :
                    s.solarPumpStatus === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                </div>
                <div className="text-xs text-gray-500 space-y-1">
                  <p>Method: {s.method}</p>
                  <p>Water: {s.waterUsageLiters}L / session</p>
                  <p>Status: <span className={`font-medium ${
                    s.solarPumpStatus === 'online' ? 'text-green-600' :
                    s.solarPumpStatus === 'maintenance' ? 'text-yellow-600' : 'text-red-600'
                  }`}>{s.solarPumpStatus.toUpperCase()}</span></p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
