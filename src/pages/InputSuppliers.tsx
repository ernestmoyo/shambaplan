import { useState } from 'react';
import { Package, MapPin, Phone, Mail, Star, Shield, Search } from 'lucide-react';
import { suppliers } from '../data/mockData';

const productCategories = ['All', 'seeds', 'fertilizer', 'pesticide', 'tools', 'solar pumps', 'drip kits'];

export default function InputSuppliers() {
  const [search, setSearch] = useState('');
  const [productFilter, setProductFilter] = useState('All');

  const filtered = suppliers.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.location.toLowerCase().includes(search.toLowerCase());
    const matchProduct = productFilter === 'All' || s.products.some((p) => p.toLowerCase().includes(productFilter.toLowerCase()));
    return matchSearch && matchProduct;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Input Suppliers</h1>
        <p className="text-sm text-gray-500">Verified agricultural input suppliers directory</p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search suppliers by name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {productCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setProductFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                productFilter === cat
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Supplier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((s) => (
          <div key={s.id} className="bg-white rounded-xl shadow-sm border border-green-100 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-earth-100">
                  <Package size={20} className="text-earth-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700">{s.name}</h3>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin size={10} /> {s.location}
                  </p>
                </div>
              </div>
              {s.verified && (
                <span className="flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                  <Shield size={10} /> Verified
                </span>
              )}
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex flex-wrap gap-1">
                {s.products.map((p) => (
                  <span key={p} className="bg-green-50 text-green-700 text-xs px-2 py-0.5 rounded capitalize">{p}</span>
                ))}
              </div>
              <p className="text-sm text-gray-600">Price Range: <span className="font-medium">{s.priceRange}</span></p>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    className={star <= Math.round(s.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                  />
                ))}
                <span className="text-xs text-gray-500 ml-1">{s.rating}</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-1">
              <p className="text-xs text-gray-500 flex items-center gap-2">
                <Phone size={12} /> {s.contact}
              </p>
              <p className="text-xs text-gray-500 flex items-center gap-2">
                <Mail size={12} /> {s.email}
              </p>
            </div>

            <button className="mt-3 w-full py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors">
              Contact Supplier
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <Package size={48} className="mx-auto mb-3 opacity-50" />
          <p>No suppliers match your search criteria.</p>
        </div>
      )}
    </div>
  );
}
