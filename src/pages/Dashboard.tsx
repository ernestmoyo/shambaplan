import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area,
} from 'recharts';
import {
  MapPin, Sprout, TrendingUp, Droplets, AlertTriangle, Sun, CloudRain, ThermometerSun, CalendarDays,
} from 'lucide-react';
import { dashboardStats, monthlyRevenue, cropDistribution, weatherData, cropPlans } from '../data/mockData';
import { useStore } from '../store/useStore';

function StatCard({ icon: Icon, label, value, sub, color }: { icon: React.ElementType; label: string; value: string | number; sub?: string; color: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5 flex items-start gap-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const farms = useStore((s) => s.farms);
  const activeFarms = farms.filter((f) => f.status === 'active').length;
  const upcomingTasks = cropPlans.filter((c) => c.status === 'planted' || c.status === 'growing');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500">Farm overview and key metrics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={MapPin} label="Registered Farms" value={farms.length} sub={`${activeFarms} active`} color="bg-green-600" />
        <StatCard icon={Sprout} label="Active Crop Cycles" value={dashboardStats.activeCropCycles} sub="Across 3 regions" color="bg-earth-500" />
        <StatCard icon={TrendingUp} label="Yield Increase" value={`${dashboardStats.avgYieldIncrease}%`} sub="vs. rain-fed baseline" color="bg-harvest-500" />
        <StatCard icon={Droplets} label="Irrigated Farms" value={dashboardStats.farmersUsingIrrigation} sub="Solar + Drip" color="bg-blue-500" />
      </div>

      {/* Weather Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {weatherData.map((w) => (
          <div key={w.location} className="bg-white rounded-xl shadow-sm border border-green-100 p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-700">{w.location}</h3>
              {w.condition === 'Sunny' ? <Sun size={20} className="text-yellow-500" /> : w.rainfall > 5 ? <CloudRain size={20} className="text-blue-500" /> : <ThermometerSun size={20} className="text-orange-400" />}
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-2xl font-bold text-gray-800">{w.temperature}°C</span>
              <div className="text-gray-500">
                <p>Humidity: {w.humidity}%</p>
                <p>Rain: {w.rainfall}mm</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-2">{w.forecast}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Revenue vs Costs (TZS)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
              <Tooltip formatter={(v) => `TZS ${Number(v).toLocaleString()}`} />
              <Area type="monotone" dataKey="revenue" stroke="#16a34a" fill="#dcfce7" strokeWidth={2} name="Revenue" />
              <Area type="monotone" dataKey="costs" stroke="#c74e07" fill="#ffefd4" strokeWidth={2} name="Costs" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Crop Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Crop Distribution (%)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={cropDistribution} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                {cropDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming Tasks & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <CalendarDays size={18} /> Upcoming Tasks
          </h3>
          <div className="space-y-3">
            {upcomingTasks.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-700">{t.crop}</p>
                  <p className="text-xs text-gray-500">Harvest: {t.harvestDate}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  t.status === 'growing' ? 'bg-green-200 text-green-800' : 'bg-blue-200 text-blue-800'
                }`}>
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <AlertTriangle size={18} className="text-harvest-500" /> Market Alerts
          </h3>
          <div className="space-y-3">
            <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
              <p className="text-sm font-medium text-gray-700">Cabbage prices dropping</p>
              <p className="text-xs text-gray-500">Down 5% at Kariakoo market - consider delaying harvest</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
              <p className="text-sm font-medium text-gray-700">Pepper prices surging</p>
              <p className="text-xs text-gray-500">Up 12% at Kariakoo - good time to sell</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
              <p className="text-sm font-medium text-gray-700">Onion supply increasing</p>
              <p className="text-xs text-gray-500">Mwanza harvests expected - prices may dip next week</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
              <p className="text-sm font-medium text-gray-700">Okra demand high</p>
              <p className="text-xs text-gray-500">Export buyers offering TZS 3,000/kg - premium rates</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
