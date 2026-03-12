import { create } from 'zustand';
import type { Farm, CropPlan, Buyer, Supplier } from '../types';
import { farms as initialFarms, cropPlans as initialPlans, buyers as initialBuyers, suppliers as initialSuppliers } from '../data/mockData';

interface AppState {
  farms: Farm[];
  cropPlans: CropPlan[];
  buyers: Buyer[];
  suppliers: Supplier[];
  sidebarOpen: boolean;
  addFarm: (farm: Farm) => void;
  addCropPlan: (plan: CropPlan) => void;
  addBuyer: (buyer: Buyer) => void;
  toggleSidebar: () => void;
}

export const useStore = create<AppState>((set) => ({
  farms: initialFarms,
  cropPlans: initialPlans,
  buyers: initialBuyers,
  suppliers: initialSuppliers,
  sidebarOpen: true,
  addFarm: (farm) => set((state) => ({ farms: [...state.farms, farm] })),
  addCropPlan: (plan) => set((state) => ({ cropPlans: [...state.cropPlans, plan] })),
  addBuyer: (buyer) => set((state) => ({ buyers: [...state.buyers, buyer] })),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
