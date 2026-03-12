import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Plus, X, Search, Filter } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Farm } from '../types';

const farmSchema = z.object({
  farmerName: z.string().min(2, 'Name required'),
  location: z.enum(['Tanga', 'Kigoma', 'Mwanza']),
  farmSize: z.coerce.number().min(0.1, 'Min 0.1 acres'),
  irrigationType: z.enum(['rain-fed', 'drip', 'solar-pump']),
  soilType: z.enum(['clay', 'loam', 'sandy', 'silt']),
  crops: z.string().min(1, 'At least one crop'),
});

type FarmForm = z.infer<typeof farmSchema>;

export default function FarmRegistry() {
  const { farms, addFarm } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FarmForm>({
    resolver: zodResolver(farmSchema) as never,
  });

  const onSubmit = (data: FarmForm) => {
    const newFarm: Farm = {
      id: `F${String(farms.length + 1).padStart(3, '0')}`,
      farmerName: data.farmerName,
      location: data.location,
      farmSize: data.farmSize,
      irrigationType: data.irrigationType,
      soilType: data.soilType,
      crops: data.crops.split(',').map((c) => c.trim().toLowerCase()),
      registeredDate: new Date().toISOString().split('T')[0],
      status: 'active',
    };
    addFarm(newFarm);
    reset();
    setShowForm(false);
  };

  const filtered = farms.filter((f) => {
    const matchSearch = f.farmerName.toLowerCase().includes(search.toLowerCase()) ||
      f.crops.some((c) => c.includes(search.toLowerCase()));
    const matchLocation = locationFilter === 'all' || f.location === locationFilter;
    return matchSearch && matchLocation;
  });

  const irrigationColor = (type: string) => {
    switch (type) {
      case 'solar-pump': return 'bg-yellow-100 text-yellow-800';
      case 'drip': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Farm Registry</h1>
          <p className="text-sm text-gray-500">Register and manage farms across Tanga, Kigoma, and Mwanza</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
        >
          <Plus size={16} /> Register Farm
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by farmer name or crop..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-gray-400" />
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
          >
            <option value="all">All Locations</option>
            <option value="Tanga">Tanga</option>
            <option value="Kigoma">Kigoma</option>
            <option value="Mwanza">Mwanza</option>
          </select>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {['Tanga', 'Kigoma', 'Mwanza'].map((loc) => (
          <div key={loc} className="bg-white rounded-lg border border-green-100 p-3 text-center">
            <p className="text-lg font-bold text-green-700">{farms.filter((f) => f.location === loc).length}</p>
            <p className="text-xs text-gray-500">{loc} Farms</p>
          </div>
        ))}
        <div className="bg-white rounded-lg border border-green-100 p-3 text-center">
          <p className="text-lg font-bold text-green-700">{farms.reduce((a, f) => a + f.farmSize, 0).toFixed(1)}</p>
          <p className="text-xs text-gray-500">Total Acres</p>
        </div>
      </div>

      {/* Farm List */}
      <div className="bg-white rounded-xl shadow-sm border border-green-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-green-50">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">ID</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Farmer</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Location</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Size (ac)</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Irrigation</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Soil</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Crops</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((f) => (
                <tr key={f.id} className="hover:bg-green-50/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{f.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-700">{f.farmerName}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-gray-600">
                      <MapPin size={12} /> {f.location}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{f.farmSize}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${irrigationColor(f.irrigationType)}`}>
                      {f.irrigationType}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 capitalize">{f.soilType}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {f.crops.map((c) => (
                        <span key={c} className="bg-green-100 text-green-700 text-xs px-1.5 py-0.5 rounded capitalize">{c}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      f.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {f.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registration Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-800">Register New Farm</h2>
              <button onClick={() => { setShowForm(false); reset(); }} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Farmer Name</label>
                <input {...register('farmerName')} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" placeholder="e.g. Amina Juma" />
                {errors.farmerName && <p className="text-xs text-red-500 mt-1">{errors.farmerName.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <select {...register('location')} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option value="Tanga">Tanga</option>
                    <option value="Kigoma">Kigoma</option>
                    <option value="Mwanza">Mwanza</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Farm Size (acres)</label>
                  <input type="number" step="0.1" {...register('farmSize')} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" placeholder="e.g. 2.5" />
                  {errors.farmSize && <p className="text-xs text-red-500 mt-1">{errors.farmSize.message}</p>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Irrigation Type</label>
                  <select {...register('irrigationType')} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option value="rain-fed">Rain-fed</option>
                    <option value="drip">Drip</option>
                    <option value="solar-pump">Solar Pump</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
                  <select {...register('soilType')} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option value="loam">Loam</option>
                    <option value="clay">Clay</option>
                    <option value="sandy">Sandy</option>
                    <option value="silt">Silt</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Crops (comma separated)</label>
                <input {...register('crops')} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-300" placeholder="e.g. tomatoes, onions, peppers" />
                {errors.crops && <p className="text-xs text-red-500 mt-1">{errors.crops.message}</p>}
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-green-600 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-green-700 transition-colors">
                  Register Farm
                </button>
                <button type="button" onClick={() => { setShowForm(false); reset(); }} className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
