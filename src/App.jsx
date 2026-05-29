import { useEffect, useMemo, useState } from 'react';
import { BsMoonStarsFill, BsSunFill } from 'react-icons/bs';
import { BiCalendarEvent } from 'react-icons/bi';
import Navbar from './components/Navbar/Navbar';
import SearchBar from './components/SearchBar/SearchBar';
import WeatherCard from './components/WeatherCard/WeatherCard';
import ForecastCard from './components/ForecastCard/ForecastCard';
import Footer from './components/Footer/Footer';
import styles from './styles/App.module.css';

const API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherBackgrounds = {
  Clear: 'sunny',
  Clouds: 'cloudy',
  Rain: 'rainy',
  Drizzle: 'rainy',
  Thunderstorm: 'storm',
  Snow: 'snow',
  Mist: 'mist',
  Smoke: 'mist',
  Haze: 'mist',
  Dust: 'mist',
  Fog: 'mist',
  Sand: 'mist',
  Ash: 'mist',
  Squall: 'storm',
  Tornado: 'storm',
};

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(true);

  const backgroundClass = useMemo(() => {
    if (!weather) return styles.empty;
    return styles[weatherBackgrounds[weather.weather[0].main] || 'mist'];
  }, [weather]);

  const handleSearch = async (query) => {
    if (!query) return;
    if (!API_KEY) {
      setError('API key OpenWeatherMap belum diatur. Isi VITE_OPENWEATHERMAP_API_KEY di file .env.');
      return;
    }

    setCity(query);
    setLoading(true);
    setError('');

    try {
      const weatherRes = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`
      );
      const weatherData = await weatherRes.json();

      if (!weatherRes.ok) {
        throw new Error(weatherData.message || 'Kota tidak ditemukan');
      }

      const forecastRes = await fetch(
        `${BASE_URL}/forecast?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric`
      );
      const forecastData = await forecastRes.json();

      const dailyForecast = forecastData.list
        .filter((item) => item.dt_txt.includes('12:00:00'))
        .slice(0, 5)
        .map((item) => ({
          date: item.dt_txt.split(' ')[0],
          icon: item.weather[0].icon,
          temp: Math.round(item.main.temp),
          condition: item.weather[0].main,
        }));

      setWeather(weatherData);
      setForecast(dailyForecast);
    } catch (err) {
      setError(err.message || 'Gagal memuat data.');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  return (
    <div className={`${styles.appWrapper} ${backgroundClass}`}>
      <Navbar darkMode={darkMode} onToggle={() => setDarkMode((prev) => !prev)} />
      <main className={styles.mainContent}>
        <section className={styles.heroSection}>
          <div className={styles.heroText}>
            <p className={styles.label}>Cuaca Hari Ini</p>
            <h1>Dashboard Cuaca Modern</h1>
            <p>
              Cari nama kota untuk melihat kondisi cuaca, temperatur, kelembapan, dan ramalan 5 hari ke depan.
            </p>
          </div>
          <button className={styles.themeButton} onClick={() => setDarkMode((prev) => !prev)}>
            {darkMode ? <BsSunFill size={18} /> : <BsMoonStarsFill size={18} />} {darkMode ? 'Light mode' : 'Dark mode'}
          </button>
        </section>

        <SearchBar onSearch={handleSearch} disabled={loading} />

        {loading ? (
          <div className={styles.statusCard}>
            <span className={styles.loader} /> Memuat data cuaca...
          </div>
        ) : error ? (
          <div className={styles.statusCard}>{error}</div>
        ) : weather ? (
          <>
            <WeatherCard data={weather} />
            <div className={styles.forecastSection}>
              <h2><BiCalendarEvent size={24} /> Ramalan 5 Hari ke Depan</h2>
              <div className={styles.forecastList}>
                {forecast.map((item) => (
                  <ForecastCard key={item.date} forecast={item} />
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className={styles.statusCard}>
            <h2>Mulai pencarian kota</h2>
            <p>Masukkan kota di atas untuk melihat cuaca dan statistik lengkap.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
