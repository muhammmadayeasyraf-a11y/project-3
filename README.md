# Dashboard Cuaca Mini Project

Aplikasi dashboard cuaca modern menggunakan React, Vite, dan CSS Modules.

## Fitur

- Navbar glassmorphism modern
- Pencarian nama kota
- Data cuaca real-time dari OpenWeatherMap
- Kartu cuaca dan ramalan 5 hari
- Loading state dan error handling
- Dark mode toggle
- Responsive untuk mobile dan desktop
- Animasi hover modern

## Struktur

- `src/components/Navbar`
- `src/components/SearchBar`
- `src/components/WeatherCard`
- `src/components/ForecastCard`
- `src/components/Footer`
- `src/styles`
- `src/App.jsx`
- `src/main.jsx`

## Install

1. `npm install`
2. Buat file `.env` di root project dengan isi:

```env
VITE_OPENWEATHERMAP_API_KEY=your_openweathermap_api_key
```

3. `npm run dev`

> Jika belum punya API key, daftar gratis di https://openweathermap.org/api.
