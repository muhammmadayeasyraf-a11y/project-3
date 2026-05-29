import styles from './Navbar.module.css';
import { WiDaySunny, WiRaindrop, WiCloud } from 'react-icons/wi';
import { BsFillCloudSunFill } from 'react-icons/bs';

function Navbar({ darkMode, onToggle }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <BsFillCloudSunFill size={28} />
          </div>
        </div>
        <div>
          <p>Weather Deck</p>
          <span>Dashboard cuaca modern</span>
        </div>
      </div>

      <div className={styles.actions}>
        <div className={styles.weatherTags}>
          <span><WiCloud /> Cloud</span>
          <span><WiRaindrop /> Humidity</span>
        </div>
        <button onClick={onToggle} className={styles.toggleButton}>
          {darkMode ? 'Light' : 'Dark'} mode
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
