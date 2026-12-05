import { describeWeather, formatTemp } from '../utils.js';
import WeatherIcon from './WeatherIcon.jsx';

export default function Forecast({ daily, unit }) {
  // Lowest and highest temperature of the week, used to size the bars
  const low = Math.min(...daily.temperature_2m_min);
  const range = Math.max(...daily.temperature_2m_max) - low || 1;

  return (
    <section className="week">
      <h3>5-day forecast</h3>
      <ul className="forecast">
        {daily.time.map((date, i) => {
          const { label, icon } = describeWeather(daily.weather_code[i]);
          const day = new Date(`${date}T00:00`).toLocaleDateString('en-IN', { weekday: 'short' });
          return (
            <li key={date}>
              <span>{day}</span>
              <span className="day-icon"><WeatherIcon name={icon} label={label} /></span>
              <small>{formatTemp(daily.temperature_2m_min[i], unit)}</small>
              <span className="bar" aria-hidden="true">
                <span
                  style={{
                    left: `${((daily.temperature_2m_min[i] - low) / range) * 100}%`,
                    width: `${((daily.temperature_2m_max[i] - daily.temperature_2m_min[i]) / range) * 100}%`,
                  }}
                />
              </span>
              <strong>{formatTemp(daily.temperature_2m_max[i], unit)}</strong>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
