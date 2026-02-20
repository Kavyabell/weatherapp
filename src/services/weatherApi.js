import axios from 'axios';

const API_BASE = 'https://api.weatherstack.com';
const API_KEY = import.meta.env.VITE_WEATHERSTACK_API_KEY;

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  params: { access_key: API_KEY },
});

/**
 * Maps Weatherstack API error codes to user-friendly messages
 */
const ERROR_MESSAGES = {
  101: 'Invalid API key. Please check your configuration.',
  104: 'Monthly API request limit reached. Upgrade your plan.',
  404: 'Resource not found.',
  429: 'Too many requests. Please try again later.',
  601: 'Please enter a valid location.',
  603: 'Historical data requires Standard plan or higher.',
  604: 'Bulk queries require Professional plan or higher.',
  609: 'Forecast data requires Professional plan or higher.',
  611: 'Invalid historical date. Use format YYYY-MM-DD.',
  616: 'Latitude is required for marine data.',
  617: 'Longitude is required for marine data.',
  621: 'Invalid tide parameter for marine data.',
};

/**
 * Get user-friendly error message from API response
 */
function getErrorMessage(error) {
  const code = error?.response?.data?.error?.code;
  const info = error?.response?.data?.error?.info;
  return ERROR_MESSAGES[code] || info || 'Unable to fetch weather data. Please try again.';
}

/**
 * Current Weather - Real-time weather data for any location
 * @param {string} query - City name, ZIP code, coordinates, or IP
 * @param {string} units - m (metric), f (fahrenheit), s (scientific)
 */
export async function getCurrentWeather(query, units = 'm') {
  try {
    const { data } = await apiClient.get('/current', {
      params: { query, units },
    });
    if (data.error) throw new Error(getErrorMessage({ response: { data } }));
    return data;
  } catch (err) {
    if (err.response?.data) {
      throw new Error(getErrorMessage(err));
    }
    throw err;
  }
}

/**
 * Historical Weather - Past weather data (Standard plan+)
 * @param {string} query - Location identifier
 * @param {string} historicalDate - Date in YYYY-MM-DD format
 * @param {boolean} hourly - Include hourly breakdown
 * @param {string} units - m, f, or s
 */
export async function getHistoricalWeather(query, historicalDate, hourly = false, units = 'm') {
  try {
    const { data } = await apiClient.get('/historical', {
      params: {
        query,
        historical_date: historicalDate,
        hourly: hourly ? 1 : 0,
        units,
      },
    });
    if (data.error) throw new Error(getErrorMessage({ response: { data } }));
    return data;
  } catch (err) {
    if (err.response?.data) {
      throw new Error(getErrorMessage(err));
    }
    throw err;
  }
}

/**
 * Weather Forecast - Up to 14 days (Professional plan+)
 * @param {string} query - Location identifier
 * @param {number} forecastDays - 1-14
 * @param {boolean} hourly - Include hourly data
 * @param {string} units - m, f, or s
 */
export async function getForecastWeather(query, forecastDays = 7, hourly = false, units = 'm') {
  try {
    const { data } = await apiClient.get('/forecast', {
      params: {
        query,
        forecast_days: Math.min(14, Math.max(1, forecastDays)),
        hourly: hourly ? 1 : 0,
        units,
      },
    });
    if (data.error) throw new Error(getErrorMessage({ response: { data } }));
    return data;
  } catch (err) {
    if (err.response?.data) {
      throw new Error(getErrorMessage(err));
    }
    throw err;
  }
}

/**
 * Marine Weather - Ocean/marine conditions (requires lat/lon)
 * Uses current endpoint with lat,lon for coastal/marine locations
 * Note: Full marine (tide, waves) may require specific plan
 */
export async function getMarineWeather(lat, lon, units = 'm') {
  try {
    const query = `${lat},${lon}`;
    const { data } = await apiClient.get('/current', {
      params: { query, units },
    });
    if (data.error) throw new Error(getErrorMessage({ response: { data } }));
    return data;
  } catch (err) {
    if (err.response?.data) {
      throw new Error(getErrorMessage(err));
    }
    throw err;
  }
}
