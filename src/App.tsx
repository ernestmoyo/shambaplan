import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import FarmRegistry from './pages/FarmRegistry';
import CropPlanner from './pages/CropPlanner';
import MarketPrices from './pages/MarketPrices';
import IrrigationManager from './pages/IrrigationManager';
import InputSuppliers from './pages/InputSuppliers';
import BuyerConnections from './pages/BuyerConnections';
import ProfitabilityCalculator from './pages/ProfitabilityCalculator';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/farms" element={<FarmRegistry />} />
        <Route path="/crop-planner" element={<CropPlanner />} />
        <Route path="/market-prices" element={<MarketPrices />} />
        <Route path="/irrigation" element={<IrrigationManager />} />
        <Route path="/suppliers" element={<InputSuppliers />} />
        <Route path="/buyers" element={<BuyerConnections />} />
        <Route path="/profitability" element={<ProfitabilityCalculator />} />
      </Route>
    </Routes>
  );
}
