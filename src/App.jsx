import { useEffect, useState } from 'react';
import { getWeather } from './api.js';
import SearchBar from './components/SearchBar.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import Forecast from './components/Forecast.jsx';
import { skyFor } from './utils.js';

const QUICK_CITIES = ['Chennai', 'Trichy', 'Bengaluru', 'Delhi'];

function loadCity() {
  try {
    return localStorage.getItem('city') || 'Chennai';
  } catch {
    return 'Chennai';
  }
}

export default function App() {
  // An object, so searching the same city again still triggers a fetch (useful after an error)
  const [query, setQuery] = useState(() => ({ city: loadCity() }));
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('C');

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await getWeather(query.city, controller.signal);
        setWeather(data);
        try {
          localStorage.setItem('city', query.city);
        } catch {
          // storage can be blocked; the app still works
        }
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message === 'Failed to fetch' ? 'Network problem. Check your connection.' : err.message);
        setWeather(null);
      }
      if (!controller.signal.aborted) setLoading(false);
    }

    load();
    return () => controller.abort(); // cancel the old request if a new search starts
  }, [query]);

  return (
    <main className={`app ${weather ? skyFor(weather.current.weather_code) : ''}`}>
      <header>
        <h1>Plan your day by the sky</h1>
        <button className="unit" onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}>
          Show °{unit === 'C' ? 'F' : 'C'}
        </button>
      </header>

      <SearchBar onSearch={(city) => setQuery({ city })} />
      <div className="quick">
        {QUICK_CITIES.map((city) => (
          <button key={city} onClick={() => setQuery({ city })}>{city}</button>
        ))}
      </div>

      {loading && <p role="status">Loading…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && weather && (
        <>
          <CurrentWeather weather={weather} unit={unit} />
          <Forecast daily={weather.daily} unit={unit} />
        </>
      )}

      <footer>
        Weather data by <a href="https://open-meteo.com/">Open-Meteo</a>
      </footer>
    </main>
  );
}
