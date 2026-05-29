import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import styles from './SearchBar.module.css';

function SearchBar({ onSearch, disabled }) {
  const [input, setInput] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(input.trim());
  };

  return (
    <form className={styles.searchBar} onSubmit={handleSubmit}>
      <div className={styles.fieldGroup}>
        <label htmlFor="cityInput">Cari kota</label>
        <input
          id="cityInput"
          type="text"
          placeholder="Contoh: Jakarta"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={disabled}
          aria-label="Masukkan nama kota"
        />
      </div>
      <button type="submit" disabled={disabled || !input}>
        <FiSearch size={18} /> Cari
      </button>
    </form>
  );
}

export default SearchBar;
