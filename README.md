# 🌍 Global City Insights — Real-Time Data Dashboard

A full-stack web application displaying real-time weather, AQI, population, and currency data for 10 global cities on an interactive world map.

---

## 📁 Project Structure

```
global-city-insights/
├── backend/                    # Node.js + Express + MongoDB
│   ├── models/
│   │   └── CityData.js         # Mongoose schema
│   ├── routes/
│   │   └── api.js              # REST API endpoints
│   ├── services/
│   │   ├── cities.js           # City config & AQI constants
│   │   └── dataFetcher.js      # API integration logic
│   ├── server.js               # Express app + cron scheduler
│   ├── .env.example
│   └── package.json
│
├── frontend/                   # React app
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── WorldMap.js     # Leaflet map with city markers
│   │   │   ├── CityModal.js    # Modal: gauges, metrics, trends
│   │   │   ├── CityCards.js    # Sidebar city cards
│   │   │   └── Header.js       # Header with countdown
│   │   ├── hooks/
│   │   │   └── useCityData.js  # Polling hook (30s interval)
│   │   ├── utils/
│   │   │   ├── api.js          # Axios API calls
│   │   │   └── helpers.js      # Colors, formatting
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Leaflet / React-Leaflet, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (free tier) |
| Scheduling | node-cron (30-min refresh) |
| Weather API | OpenWeatherMap (free tier) |
| AQI API | OpenWeatherMap Air Pollution API |
| Currency API | ExchangeRate-API (free tier) |
| Deployment | Render / Railway / Vercel |

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier)
- OpenWeatherMap API key (free at openweathermap.org)
- ExchangeRate-API key (free at exchangerate-api.com)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your actual keys
```

**`.env` contents:**
```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/global-city-insights
OPENWEATHER_API_KEY=your_key_here
EXCHANGE_RATE_API_KEY=your_key_here
PORT=5000
FRONTEND_URL=http://localhost:3000
```

```bash
npm start    # or: npm run dev (with nodemon)
```

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Set REACT_APP_API_URL to your backend URL
```

**`.env` contents:**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_POLL_INTERVAL=30000
```

```bash
npm start
```

Open http://localhost:3000

---

## 🌐 Deployment

### Backend → Render.com (Free Tier)

1. Push to GitHub
2. Create a new **Web Service** on Render
3. Set root directory to `backend/`
4. Build command: `npm install`
5. Start command: `node server.js`
6. Add environment variables in Render dashboard

### Frontend → Vercel (Free Tier)

1. Import repo on Vercel
2. Set root directory to `frontend/`
3. Add environment variable: `REACT_APP_API_URL=https://your-render-url.onrender.com/api`
4. Deploy

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cities` | Latest data for all 10 cities |
| GET | `/api/cities/:name` | Latest data for one city |
| GET | `/api/cities/:name/history?days=7` | Historical data (7–15 days) |
| POST | `/api/refresh` | Manually trigger data refresh |
| GET | `/api/stats` | DB statistics |
| GET | `/health` | Server health check |

---

## 🗺 The 10 Cities

| City | Country | Currency |
|---|---|---|
| Tokyo | Japan | JPY |
| New York | USA | USD |
| London | UK | GBP |
| Mumbai | India | INR |
| Dubai | UAE | AED |
| Sydney | Australia | AUD |
| Paris | France | EUR |
| São Paulo | Brazil | BRL |
| Cairo | Egypt | EGP |
| Singapore | Singapore | SGD |

---

## ✨ Features

- **Interactive 2D World Map** with dark CARTO tiles
- **Clickable city markers** (fill color = temperature, border = AQI)
- **City modal** with:
  - Temperature gauge (visual bar)
  - AQI color indicator with category label
  - Full metrics table (weather + air quality)
  - Currency vs INR and USD comparison
  - Historical trend charts (7/10/15 days)
- **Auto-polling** every 30 seconds with countdown timer
- **Sidebar** showing all 10 cities at a glance
- **MongoDB Atlas** storing data history (30-min intervals)
- **Mobile responsive** design
- **Loading skeletons** and error handling

---

## 📊 Data Sources

- **Weather + AQI**: OpenWeatherMap API (free tier, 1000 calls/day)
- **Currency**: ExchangeRate-API (free tier, 1500 calls/month)
- **Population**: Hardcoded from World Population Review 2024

---

## 🔑 Getting Free API Keys

### OpenWeatherMap
1. Go to https://openweathermap.org/api
2. Sign up for free
3. Navigate to API Keys
4. Copy your default key (active within 2 hours)
5. Used for both `/weather` and `/air_pollution` endpoints

### ExchangeRate-API
1. Go to https://www.exchangerate-api.com/
2. Sign up for free
3. Get your API key from the dashboard
4. Free tier: 1,500 requests/month (more than enough)

### MongoDB Atlas
1. Go to https://cloud.mongodb.com/
2. Create a free account
3. Create a free M0 cluster
4. Create a database user
5. Whitelist IP: 0.0.0.0/0 (allow all for Render)
6. Get connection string from "Connect > Drivers"
