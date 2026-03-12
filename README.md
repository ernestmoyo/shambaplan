# ShambaPlan - Agricultural Commercialization Toolkit

A decision-support tool for smallholder vegetable and crop farmers transitioning from subsistence to commercial farming in Tanzania. Built by **7Square Inc.**

## Programme Alignment

ShambaPlan supports **vegetable commercialization programs** across Tanzania, helping smallholder farmers using solar-powered drip irrigation who have doubled production from 2,000 to 4,000 plants per cycle.

Key regions: **Tanga**, **Kigoma**, and **Mwanza**.

## Features

### 1. Dashboard
- Farm overview with key metrics: total farms, active crop cycles, market alerts
- Weather summary across programme regions
- Revenue vs costs area chart
- Crop distribution pie chart
- Upcoming tasks and market alerts

### 2. Farm Registry
- Register and manage farms across Tanga, Kigoma, and Mwanza
- Track farmer name, location, farm size, irrigation type, soil type, crop history
- Search and filter by location and crops
- Form validation with Zod schema

### 3. Crop Planner
- Visual crop calendar with planting/harvesting windows for 7 crops: tomatoes, onions, peppers, cabbage, spinach, okra, watermelon
- Active crop plan tracking with status indicators
- Input cost calculator with cost breakdown charts
- Projected profit calculations per crop per acre

### 4. Market Prices
- Real-time-style price dashboard across Kariakoo (Dar es Salaam), Tanga Central, and Mwanza City markets
- Price trend indicators (up/down/stable) with percentage changes
- "Best Time to Sell" recommendations
- 6-month price trend line charts
- Filter by crop type

### 5. Irrigation Manager
- Irrigation scheduling based on crop type, growth stage, and method
- Water usage tracking across farms
- Solar pump status simulation (online/offline/maintenance)
- Drip vs flood irrigation comparison charts
- Efficiency and yield radar visualization

### 6. Input Suppliers
- Directory of verified agricultural input suppliers
- Supplier details: name, location, products, contact, price ranges, ratings
- Filter by product category (seeds, fertilizer, pesticide, tools, solar pumps, drip kits)
- Verification badges for trusted suppliers

### 7. Buyer Connections
- Link farmers to buyers based on crop availability
- Buyer profiles with preferred crops, volume needs, and price offers
- Automatic farmer-buyer matching algorithm
- Status tracking (active/pending/completed)

### 8. Profitability Calculator
- Full farm economics: input costs vs expected revenue
- ROI per crop per acre with visual comparison
- Break-even analysis per crop
- Interactive parameter adjustment for what-if scenarios
- Horizontal ROI comparison chart with color-coded performance

## Tech Stack

| Technology | Purpose |
|---|---|
| **Vite** | Build tool and dev server |
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **React Router v6** | Client-side routing |
| **Recharts** | Data visualization and charts |
| **Lucide React** | Icon system |
| **Zustand** | Lightweight state management |
| **React Hook Form + Zod** | Form handling and validation |

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
cd 04-shambaplan
npm install
npm run dev
```

The application runs on **http://localhost:5104**.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
04-shambaplan/
├── public/
├── src/
│   ├── components/
│   │   ├── Layout.tsx          # Main layout with sidebar
│   │   └── Sidebar.tsx         # Navigation sidebar
│   ├── data/
│   │   └── mockData.ts         # Mock data (farms, prices, suppliers, etc.)
│   ├── pages/
│   │   ├── Dashboard.tsx       # Farm overview dashboard
│   │   ├── FarmRegistry.tsx    # Farm registration & management
│   │   ├── CropPlanner.tsx     # Crop calendar & cost calculator
│   │   ├── MarketPrices.tsx    # Market price tracking
│   │   ├── IrrigationManager.tsx # Irrigation scheduling
│   │   ├── InputSuppliers.tsx  # Supplier directory
│   │   ├── BuyerConnections.tsx # Farmer-buyer matching
│   │   └── ProfitabilityCalculator.tsx # Farm economics
│   ├── store/
│   │   └── useStore.ts         # Zustand global state
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── App.tsx                 # Router configuration
│   ├── main.tsx                # Application entry point
│   └── index.css               # Tailwind + custom theme
├── index.html
├── vite.config.ts
├── package.json
└── README.md
```

## Mock Data

All data is realistic and region-specific:
- **Farms**: 10 registered farms across Tanga, Kigoma, and Mwanza
- **Crop Plans**: 8 active/completed crop cycles
- **Market Prices**: 19 price entries across 3 markets and 7 crops (TZS)
- **Irrigation Schedules**: 7 active schedules with solar pump status
- **Suppliers**: 8 verified agricultural input suppliers
- **Buyers**: 7 active crop buyers with volume requirements
- **Weather**: Region-specific weather summaries

## Future Enhancements

- **Weather API Integration** - Real-time weather data from OpenWeatherMap or similar
- **SMS Price Alerts** - Africa's Talking / Twilio SMS integration for market price notifications
- **Satellite Imagery** - NDVI crop health monitoring via Sentinel-2 or Planet Labs
- **Mobile App** - React Native companion app for field use
- **Offline Support** - Service worker for areas with limited connectivity
- **Multi-language** - Swahili language support for local farmers
- **Export Reports** - PDF/CSV export of farm economics and crop plans
- **Cooperative Management** - Group farming and shared resource tracking

## Contributing

Open source contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## License

MIT License

## Contact

**7Square Inc.**

- Website: [7squareinc.com](https://7squareinc.com)
- Email: [info@7squareinc.com](mailto:info@7squareinc.com)
- Technical Lead: [ernest@7squareinc.com](mailto:ernest@7squareinc.com)
- Phone: +255 755 731 262

---

*A 7Square Inc. product - Supporting agricultural commercialization for smallholder farmers in Tanzania.*
