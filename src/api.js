// All API calls live here, so components only deal with UI.

export async function getWeather(city, signal) {
  // Step 1: turn the city name into latitude and longitude
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
    { signal }
  );
  if (!geoRes.ok) throw new Error('Could not search for that city. Try again.');

  const geo = await geoRes.json();
  if (!geo.results) throw new Error(`No city found for "${city}". Check the spelling.`);

  const { latitude, longitude, name, country } = geo.results[0];

  // Step 2: get the weather for those coordinates
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: 5,
  });
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
  if (!res.ok) throw new Error('Could not load the weather. Try again.');

  const data = await res.json();
  return { name, country, current: data.current, daily: data.daily };
}
