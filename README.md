# WeatherStack Weather Dashboard

A professional React weather application with glassmorphic UI, powered by the [Weatherstack API](https://weatherstack.com/documentation) (APILayer).

## Features

- **Current Weather** – Real-time weather for any city, ZIP code, or coordinates
- **Forecast** – Up to 14-day weather forecast (plan-dependent)
- **Historical** – Past weather data from 2008 (Standard plan+)
- **Marine** – Coastal/ocean weather using latitude and longitude

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React (icons)

## Setup

1. Clone and install dependencies:

   ```bash
   cd weather-app
   npm install
   ```

2. Configure API key (create `.env` from example):

   ```bash
   cp .env.example .env
   ```

   Add your Weatherstack API key to `.env`:

   ```
   VITE_WEATHERSTACK_API_KEY=your_api_key
   ```

3. Run the app:

   ```bash
   npm run dev
   ```

## Build

```bash
npm run build
npm run preview
```

## API Plan Notes

- **Current** – Available on all plans
- **Historical** – Standard plan and higher
- **Forecast** – Professional plan and higher
- **Marine** – Uses current endpoint with lat/lon; full marine data may require specific plan
