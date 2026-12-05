import { describeWeather, formatTemp } from '../utils.js';
import WeatherIcon from './WeatherIcon.jsx';

export default function CurrentWeather({ weather, unit }) {
  const { name, country, current } = weather;
  const { label, icon } = describeWeather(current.weather_code);

  return (
    <section className="current">
      <h2>{[name, country].filter(Boolean).join(', ')}</h2>
      <div className="icon" aria-hidden="true"><WeatherIcon name={icon} label={label} /></div>
      <p className="temp">{formatTemp(current.temperature_2m, unit)}</p>
      <p>{label}</p>
      <ul className="details">
        <li><span>Feels like</span>{formatTemp(current.apparent_temperature, unit)}</li>
        <li><span>Humidity</span>{current.relative_humidity_2m}%</li>
        <li><span>Wind</span>{Math.round(current.wind_speed_10m)} km/h</li>
      </ul>
    </section>
  );
}
