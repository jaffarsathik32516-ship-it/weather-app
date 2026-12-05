// Open-Meteo returns a numeric WMO weather code. This maps it to text and an icon.
export function describeWeather(code) {
  if (code === 0) return { label: 'Clear sky', icon: 'sun' };
  if (code <= 2) return { label: 'Partly cloudy', icon: 'partly' };
  if (code === 3) return { label: 'Overcast', icon: 'cloud' };
  if (code <= 48) return { label: 'Fog', icon: 'fog' };
  if (code <= 57) return { label: 'Drizzle', icon: 'rain' };
  if (code <= 67) return { label: 'Rain', icon: 'rain' };
  if (code <= 77) return { label: 'Snow', icon: 'snow' };
  if (code <= 82) return { label: 'Rain showers', icon: 'rain' };
  if (code <= 86) return { label: 'Snow showers', icon: 'snow' };
  return { label: 'Thunderstorm', icon: 'storm' };
}

// Picks the banner colour for the current weather
export function skyFor(code) {
  if (code <= 2) return 'sunny';
  if (code <= 48) return 'cloudy';
  if (code >= 95) return 'storm';
  return 'rainy';
}

// The API gives Celsius; convert only when displaying.
export function formatTemp(celsius, unit) {
  const value = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${unit}`;
}
