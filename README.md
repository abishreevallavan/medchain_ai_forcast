
--final--

# MedChain AI Forecasting with MongoDB

A medicine demand forecasting application with MongoDB database integration for storing and managing forecast data.
## Features

- AI-powered medicine demand forecasting
- Region-aware predictions (urban/rural)
- Seasonal demand analysis
- MongoDB database integration
- Historical forecast management
- Real-time data storage and retrieval

## Prerequisites

- Node.js 18+ 
- MongoDB (local or MongoDB Atlas)
- npm or pnpm

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB locally on your machine
2. Start MongoDB service
3. Create a database named `medchain-forecasting`

#### Option B: MongoDB Atlas (Recommended)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string

### 3. Environment Configuration

Create a `.env.local` file in the root directory:

```bash
# Copy the example file
cp env.example .env.local
```

Edit `.env.local` and add your MongoDB connection string:

```env
# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/medchain-forecasting

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medchain-forecasting
```

### 4. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Database Schema

The application uses the following MongoDB collections:

### Forecasts Collection
```javascript
{
  medicine: String,           // Medicine name
  region: String,            // Region name
  period: String,            // "quarterly" or "annual"
  regionType: String,        // "urban" or "rural"
  predictions: [{
    month: String,           // Month name
    demand: Number,          // Predicted demand
    lowerBound: Number,      // Lower confidence bound
    upperBound: Number,      // Upper confidence bound
    threshold: Number        // Alert threshold
  }],
  recommendations: [String], // AI recommendations
  riskLevel: String,         // "low", "medium", or "high"
  createdAt: Date,           // Creation timestamp
  updatedAt: Date            // Last update timestamp
}
```

## API Endpoints

- `POST /api/forecasts` - Save a new forecast
- `GET /api/forecasts` - Get all forecasts
- `GET /api/forecasts/[id]` - Get a specific forecast
- `PUT /api/forecasts/[id]` - Update a forecast
- `DELETE /api/forecasts/[id]` - Delete a forecast

## Usage

1. **Generate Forecast**: Use the form to select medicine, region, and period
2. **View Results**: See the generated forecast with charts and insights
3. **Historical Data**: View previously generated forecasts in the Database tab
4. **Manage Data**: Delete old forecasts as needed

## Project Structure

```
├── app/
│   ├── api/forecasts/          # API routes for forecast CRUD
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── forecast-form.tsx       # Forecast generation form
│   ├── forecast-results.tsx    # Results display
│   ├── historical-forecasts.tsx # Database management
│   └── ui/                     # UI components
├── lib/
│   ├── mongodb.ts             # Database connection
│   └── api.ts                 # API utilities
├── models/
│   └── Forecast.ts            # Mongoose model
└── types/
    └── forecast.ts            # TypeScript types
```

## Troubleshooting

### Connection Issues
- Ensure MongoDB is running (local) or accessible (Atlas)
- Check your connection string in `.env.local`
- Verify network connectivity for Atlas

### Data Not Saving
- Check browser console for errors
- Verify API routes are working
- Ensure database permissions are correct

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. "# medchain_ai_forcast" 
