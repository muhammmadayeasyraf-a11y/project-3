import styles from './WeatherCard.module.css';

function WeatherCard({ data }) {
  const { name, main, weather, wind, visibility, sys } = data;
  const icon = weather[0].icon;
  const condition = weather[0].main;

  return (
    <section className={styles.weatherCard}>
      <div className={styles.header}>
        <div>
          <p className={styles.city}>{name}, {sys.country}</p>
          <p className={styles.condition}>{condition}</p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
          alt={weather[0].description}
          className={styles.weatherIcon}
        />
      </div>

      <div className={styles.mainInfo}>
        <h2>{Math.round(main.temp)}°C</h2>
        <div className={styles.badge}>{weather[0].description}</div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statItem}>
          <span>Feels like</span>
          <strong>{Math.round(main.feels_like)}°C</strong>
        </div>
        <div className={styles.statItem}>
          <span>Kelembapan</span>
          <strong>{main.humidity}%</strong>
        </div>
        <div className={styles.statItem}>
          <span>Kecepatan angin</span>
          <strong>{wind.speed} m/s</strong>
        </div>
        <div className={styles.statItem}>
          <span>Visibility</span>
          <strong>{visibility / 1000} km</strong>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
