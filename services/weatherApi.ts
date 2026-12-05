export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

interface GeocodingLocation {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
}

interface GeocodingResponse {
  results?: GeocodingLocation[];
}

interface CurrentWeatherResponse {
  current_weather?: {
    temperature: number;
    windspeed: number;
    weathercode: number;
  };
}

export async function fetchWeatherByCity(
  cityName: string,
): Promise<WeatherData> {
  const geocodingUrl =
    `https://geocoding-api.open-meteo.com/v1/search` +
    `?name=${encodeURIComponent(cityName)}&count=1&language=id&format=json`;

  const geocodingResponse = await fetch(geocodingUrl);
  if (!geocodingResponse.ok) {
    throw new Error('Gagal mencari kota.');
  }

  const geoData = (await geocodingResponse.json()) as GeocodingResponse;
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('Kota tidak ditemukan.');
  }

  const location = geoData.results[0];
  const weatherUrl =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`;

  const weatherResponse = await fetch(weatherUrl);
  if (!weatherResponse.ok) {
    throw new Error('Gagal mengambil data cuaca.');
  }

  const weatherData = (await weatherResponse.json()) as CurrentWeatherResponse;
  if (!weatherData.current_weather) {
    throw new Error('Data cuaca tidak tersedia.');
  }

  return {
    city: location.name,
    country: location.country || '',
    temperature: weatherData.current_weather.temperature,
    windspeed: weatherData.current_weather.windspeed,
    weathercode: weatherData.current_weather.weathercode,
  };
}
