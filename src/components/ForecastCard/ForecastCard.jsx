import styles from './ForecastCard.module.css';

function ForecastCard({ forecast }) {
  return (
    <article className={styles.card}>
      <p className={styles.date}>{forecast.date}</p>
      <img
        src={`https://openweathermap.org/img/wn/${forecast.icon}@2x.png`}
        alt={forecast.condition}
        className={styles.icon}
      />
      <p className={styles.condition}>{forecast.condition}</p>
      <p className={styles.temp}>{forecast.temp}°C</p>
    </article>
  );
}

export default ForecastCard;
