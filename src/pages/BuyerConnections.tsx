import { useState } from 'react';
import { Users, MapPin, Phone, ShoppingCart, CheckCircle, Clock, Search, Handshake } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function BuyerConnections() {
  const { buyers, farms } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = buyers.filter((b) => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.preferredCrops.some((c) => c.includes(search.toLowerCase()));
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Match farmers to buyers
  const getMatchingFarmers = (buyer: typeof buyers[0]) => {
    return farms.filter((f) =>
      f.status === 'active' &&
      f.crops.some((crop) => buyer.preferredCrops.includes(crop))
    );
  };

  const totalVolume = buyers.reduce((a, b) => a + b.volumeKg, 0);
  const activeBuyers = buyers.filter((b) => b.status === 'active').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Buyer Connections</h1>
        <p className="text-sm text-gray-500">Connect farmers with buyers based on crop availability and volume needs</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-green-600 text-white"><Users size={20} /></div>
          <div>
            <p className="text-sm text-gray-500">Active Buyers</p>
            <p className="text-xl font-bold text-gray-800">{activeBuyers}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-earth-500 text-white"><ShoppingCart size={20} /></div>
          <div>
            <p className="text-sm text-gray-500">Total Demand</p>
            <p className="text-xl font-bold text-gray-800">{(totalVolume / 1000).toFixed(1)}t</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-green-100 p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-harvest-500 text-white"><Handshake size={20} /></div>
          <div>
            <p className="text-sm text-gray-500">Potential Matches</p>
            <p className="text-xl font-bold text-gray-800">{buyers.reduce((a, b) => a + getMatchingFarmers(b).length, 0)}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search buyers or crops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'active', 'pending', 'completed'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
                statusFilter === s
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Buyer Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((b) => {
          const matchedFarmers = getMatchingFarmers(b);
          return (
            <div key={b.id} className="bg-white rounded-xl shadow-sm border border-green-100 p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-700 text-lg">{b.name}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin size={12} /> {b.location}
                  </p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                  b.status === 'active' ? 'bg-green-100 text-green-700' :
                  b.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {b.status === 'active' ? <CheckCircle size={12} /> : <Clock size={12} />}
                  {b.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Volume Needed</p>
                  <p className="text-lg font-bold text-gray-700">{b.volumeKg.toLocaleString()} kg</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Price Offered</p>
                  <p className="text-lg font-bold text-green-600">TZS {b.pricePerKg.toLocaleString()}/kg</p>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Preferred Crops</p>
                <div className="flex flex-wrap gap-1">
                  {b.preferredCrops.map((c) => (
                    <span key={c} className="bg-earth-100 text-earth-700 text-xs px-2 py-0.5 rounded capitalize">{c}</span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Matching Farmers ({matchedFarmers.length})</p>
                {matchedFarmers.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {matchedFarmers.slice(0, 4).map((f) => (
                      <span key={f.id} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded">
                        {f.farmerName}
                      </span>
                    ))}
                    {matchedFarmers.length > 4 && (
                      <span className="text-xs text-gray-400">+{matchedFarmers.length - 4} more</span>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-gray-400">No matching farmers currently</p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Phone size={12} /> {b.contact}
                </p>
                <button className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition-colors">
                  Connect
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
