import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './WeatherAlert.css';

function WeatherAlert({ setCurrentPage }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [locationName, setLocationName] = useState('');

  const getLocationAndWeather = () => {
    setLoading(true);
    setError(null);

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await fetchLocationName(latitude, longitude);
          await fetchWeather(latitude, longitude);
        },
        (error) => {
          console.error('Geolocation error:', error);
          setError('Unable to get your location. Please enable location services.');
          setLoading(false);
          // Fallback to default location (Hyderabad, India)
          setLocationName('Hyderabad, Telangana, India');
          fetchWeather(17.385, 78.4867);
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      // Fallback to default location
      setLocationName('Hyderabad, Telangana, India');
      fetchWeather(17.385, 78.4867);
    }
  };

  const fetchLocationName = async (lat, lon) => {
    try {
      // Using OpenStreetMap Nominatim API for reverse geocoding (FREE)
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
        {
          headers: {
            'User-Agent': 'SmartAgricultureApp/1.0'
          }
        }
      );

      const address = response.data.address;
      let locationString = '';

      // Build location string with more specific details
      // Priority: village/suburb > town > city > state
      if (address.village) {
        locationString = address.village;
      } else if (address.suburb) {
        locationString = address.suburb;
      } else if (address.hamlet) {
        locationString = address.hamlet;
      } else if (address.town) {
        locationString = address.town;
      } else if (address.city) {
        locationString = address.city;
      }
      
      // Add district/state for context
      if (address.county || address.state_district) {
        locationString += locationString ? ', ' : '';
        locationString += address.county || address.state_district;
      }
      
      if (address.state) {
        locationString += locationString ? ', ' : '';
        locationString += address.state;
      }

      setLocationName(locationString || `${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E`);
      console.log('📍 Detected location:', locationString);
      console.log('📍 Full address data:', address);
    } catch (err) {
      console.error('Reverse geocoding error:', err);
      setLocationName(`${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E`);
    }
  };

  useEffect(() => {
    getLocationAndWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchWeather = async (lat, lon) => {
    try {
      // Using Open-Meteo API (FREE, no API key needed)
      const response = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,is_day&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code&timezone=auto&forecast_days=7`
      );

      const data = response.data;
      
      setWeather({
        current: {
          temperature: Math.round(data.current.temperature_2m),
          humidity: data.current.relative_humidity_2m,
          precipitation: data.current.precipitation,
          weatherCode: data.current.weather_code,
          windSpeed: data.current.wind_speed_10m,
          isDay: data.current.is_day === 1
        },
        daily: data.daily,
        location: {
          latitude: data.latitude,
          longitude: data.longitude
        },
        timezone: data.timezone
      });

      // Generate farming alerts based on weather
      generateAlerts(data);
      setLoading(false);
    } catch (err) {
      console.error('Weather API error:', err);
      setError('Unable to fetch weather data. Please try again.');
      setLoading(false);
    }
  };

  const generateAlerts = (data) => {
    const farmingAlerts = [];
    const temp = data.current.temperature_2m;
    const precipitation = data.current.precipitation;
    const humidity = data.current.relative_humidity_2m;
    const isDay = data.current.is_day === 1;

    // Day/Night alert
    farmingAlerts.push({
      type: 'info',
      icon: isDay ? '☀️' : '🌙',
      title: isDay ? 'Daytime' : 'Nighttime',
      message: isDay 
        ? 'Good visibility for farming activities. Best time for spraying and field work.'
        : 'Limited visibility. Avoid heavy machinery. Good time for irrigation.',
      action: isDay ? 'Optimal for most farming tasks' : 'Plan indoor activities or rest'
    });

    // Rain prediction for next 3 days
    const rainPrediction = [];
    for (let i = 0; i < Math.min(3, data.daily.time.length); i++) {
      const date = new Date(data.daily.time[i]);
      const dayName = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' });
      const rainProb = data.daily.precipitation_probability_max[i];
      const rainAmount = data.daily.precipitation_sum[i];
      
      if (rainProb > 30 || rainAmount > 0) {
        rainPrediction.push({
          day: dayName,
          probability: rainProb,
          amount: rainAmount
        });
      }
    }

    if (rainPrediction.length > 0) {
      const rainDays = rainPrediction.map(r => `${r.day} (${r.probability}% chance, ${r.amount}mm)`).join(', ');
      farmingAlerts.push({
        type: 'warning',
        icon: '🌧️',
        title: 'Rain Forecast',
        message: `Rain expected in the coming days: ${rainDays}`,
        action: 'Plan irrigation accordingly, postpone spraying, ensure drainage'
      });
    } else {
      farmingAlerts.push({
        type: 'success',
        icon: '☀️',
        title: 'No Rain Expected',
        message: 'Clear weather for the next 3 days. Good conditions for farming.',
        action: 'Ideal time for spraying pesticides and fertilizers'
      });
    }

    // Temperature alerts
    if (temp > 35) {
      farmingAlerts.push({
        type: 'warning',
        icon: '🌡️',
        title: 'High Temperature Alert',
        message: 'Temperature above 35°C. Increase irrigation frequency. Avoid spraying pesticides during peak hours.',
        action: 'Water crops in early morning or evening'
      });
    } else if (temp < 10) {
      farmingAlerts.push({
        type: 'danger',
        icon: '❄️',
        title: 'Cold Weather Alert',
        message: 'Low temperature may damage crops. Protect sensitive plants.',
        action: 'Cover young plants, delay planting'
      });
    }

    // Current precipitation alerts
    if (precipitation > 10) {
      farmingAlerts.push({
        type: 'info',
        icon: '🌧️',
        title: 'Heavy Rain Alert',
        message: 'Heavy rainfall detected. Ensure proper drainage to prevent waterlogging.',
        action: 'Check drainage systems, postpone spraying'
      });
    } else if (precipitation === 0 && humidity < 40) {
      farmingAlerts.push({
        type: 'warning',
        icon: '☀️',
        title: 'Dry Weather Alert',
        message: 'No rainfall and low humidity. Crops may need additional watering.',
        action: 'Increase irrigation, apply mulch'
      });
    }

    // Humidity alerts
    if (humidity > 80) {
      farmingAlerts.push({
        type: 'warning',
        icon: '💧',
        title: 'High Humidity Alert',
        message: 'High humidity increases fungal disease risk. Monitor crops closely.',
        action: 'Apply preventive fungicides, improve air circulation'
      });
    }

    // Good weather
    if (temp >= 20 && temp <= 30 && humidity >= 50 && humidity <= 70 && precipitation === 0) {
      farmingAlerts.push({
        type: 'success',
        icon: '✅',
        title: 'Ideal Farming Conditions',
        message: 'Perfect weather for farming activities!',
        action: 'Good time for planting, spraying, and field work'
      });
    }

    setAlerts(farmingAlerts);
  };

  const getWeatherDescription = (code) => {
    const weatherCodes = {
      0: '☀️ Clear sky',
      1: '🌤️ Mainly clear',
      2: '⛅ Partly cloudy',
      3: '☁️ Overcast',
      45: '🌫️ Foggy',
      48: '🌫️ Foggy',
      51: '🌦️ Light drizzle',
      53: '🌦️ Moderate drizzle',
      55: '🌧️ Dense drizzle',
      61: '🌧️ Slight rain',
      63: '🌧️ Moderate rain',
      65: '🌧️ Heavy rain',
      71: '🌨️ Slight snow',
      73: '🌨️ Moderate snow',
      75: '🌨️ Heavy snow',
      77: '🌨️ Snow grains',
      80: '🌦️ Slight rain showers',
      81: '🌧️ Moderate rain showers',
      82: '⛈️ Violent rain showers',
      85: '🌨️ Slight snow showers',
      86: '🌨️ Heavy snow showers',
      95: '⛈️ Thunderstorm',
      96: '⛈️ Thunderstorm with hail',
      99: '⛈️ Thunderstorm with heavy hail'
    };
    return weatherCodes[code] || '🌤️ Unknown';
  };

  return (
    <div className="container">
      <button className="back-button" onClick={() => setCurrentPage('home')}>
        ← Back
      </button>

      <div className="header">
        <h1>🌦 Weather Alert</h1>
        <p>Real-time weather updates for your location</p>
        {locationName && (
          <div className="location-badge">
            <span className="location-icon">📍</span>
            <span className="location-text">{locationName}</span>
          </div>
        )}
      </div>

      <div className="weather-container">
        {loading && (
          <div className="loading-message">
            <div className="spinner"></div>
            <p>Getting your location and weather data...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
            <button className="retry-button" onClick={getLocationAndWeather}>
              🔄 Retry
            </button>
          </div>
        )}

        {weather && !loading && (
          <>
            <div className="current-weather-card">
              <div className="day-night-indicator">
                {weather.current.isDay ? (
                  <span className="day-badge">☀️ Day</span>
                ) : (
                  <span className="night-badge">🌙 Night</span>
                )}
              </div>
              
              <div className="weather-main">
                <div className="weather-icon-large">
                  {getWeatherDescription(weather.current.weatherCode).split(' ')[0]}
                </div>
                <div className="weather-temp">
                  <h2>{weather.current.temperature}°C</h2>
                  <p>{getWeatherDescription(weather.current.weatherCode)}</p>
                </div>
              </div>
              
              <div className="weather-details">
                <div className="detail-box">
                  <span className="detail-icon">💧</span>
                  <div>
                    <p className="detail-label">Humidity</p>
                    <p className="detail-value">{weather.current.humidity}%</p>
                  </div>
                </div>
                
                <div className="detail-box">
                  <span className="detail-icon">🌧️</span>
                  <div>
                    <p className="detail-label">Precipitation</p>
                    <p className="detail-value">{weather.current.precipitation} mm</p>
                  </div>
                </div>
                
                <div className="detail-box">
                  <span className="detail-icon">💨</span>
                  <div>
                    <p className="detail-label">Wind Speed</p>
                    <p className="detail-value">{weather.current.windSpeed} km/h</p>
                  </div>
                </div>
              </div>
            </div>

            {alerts.length > 0 && (
              <div className="alerts-section">
                <h3>🚨 Farming Alerts</h3>
                {alerts.map((alert, index) => (
                  <div key={index} className={`alert-card alert-${alert.type}`}>
                    <div className="alert-header">
                      <span className="alert-icon">{alert.icon}</span>
                      <h4>{alert.title}</h4>
                    </div>
                    <p className="alert-message">{alert.message}</p>
                    <div className="alert-action">
                      <strong>Recommended Action:</strong> {alert.action}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="location-info">
              <p>📍 {locationName}</p>
              <p className="coordinates">Coordinates: {weather.location.latitude.toFixed(4)}°N, {weather.location.longitude.toFixed(4)}°E</p>
              <button className="refresh-button" onClick={getLocationAndWeather}>
                🔄 Refresh Weather
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default WeatherAlert;
