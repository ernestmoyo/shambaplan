import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  CalendarDays,
  TrendingUp,
  Droplets,
  Package,
  Users,
  Calculator,
  Menu,
  Sprout,
} from 'lucide-react';
import { useStore } from '../store/useStore';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/farms', icon: MapPin, label: 'Farm Registry' },
  { to: '/crop-planner', icon: CalendarDays, label: 'Crop Planner' },
  { to: '/market-prices', icon: TrendingUp, label: 'Market Prices' },
  { to: '/irrigation', icon: Droplets, label: 'Irrigation Manager' },
  { to: '/suppliers', icon: Package, label: 'Input Suppliers' },
  { to: '/buyers', icon: Users, label: 'Buyer Connections' },
  { to: '/profitability', icon: Calculator, label: 'Profitability' },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useStore();

  return (
    <>
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 lg:hidden bg-green-700 text-white p-2 rounded-lg shadow-lg"
      >
        <Menu size={20} />
      </button>
      <aside
        className={`fixed top-0 left-0 h-full bg-green-900 text-white z-40 transition-all duration-300 flex flex-col ${
          sidebarOpen ? 'w-64' : 'w-0 lg:w-16'
        } overflow-hidden`}
      >
        <div className="flex items-center gap-3 px-4 py-5 border-b border-green-700">
          <Sprout size={28} className="text-green-300 shrink-0" />
          {sidebarOpen && (
            <div>
              <h1 className="text-lg font-bold tracking-tight">ShambaPlan</h1>
              <p className="text-xs text-green-300">Agri Commercialization</p>
            </div>
          )}
        </div>
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${
                  isActive
                    ? 'bg-green-700 text-white'
                    : 'text-green-200 hover:bg-green-800 hover:text-white'
                }`
              }
            >
              <Icon size={18} className="shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-green-700">
          {sidebarOpen && (
            <div className="text-xs text-green-400">
              <p>7Square Inc.</p>
              <p className="mt-1">Agri Solutions</p>
            </div>
          )}
        </div>
        <button
          onClick={toggleSidebar}
          className="hidden lg:flex items-center justify-center py-3 border-t border-green-700 hover:bg-green-800 transition-colors"
        >
          <Menu size={18} />
        </button>
      </aside>
    </>
  );
}
