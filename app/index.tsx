import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { fetchWeatherByCity, WeatherData } from '../services/weatherApi';

type WeatherInfo = {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
};

function getWeatherInfo(code: number): WeatherInfo {
  if (code === 0) {
    return { label: 'Cerah', icon: 'sunny' };
  }
  if (code <= 3) {
    return { label: 'Berawan', icon: 'partly-sunny' };
  }
  if (code <= 48) {
    return { label: 'Berkabut', icon: 'cloudy' };
  }
  if (code <= 67) {
    return { label: 'Hujan', icon: 'rainy' };
  }
  if (code <= 99) {
    return { label: 'Badai Petir', icon: 'thunderstorm' };
  }
  return { label: 'Tidak Diketahui', icon: 'cloud' };
}

export default function WeatherScreen() {
  const [city, setCity] = useState<string>('Bandung');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(searchCity: string) {
    if (!searchCity.trim()) {
      return;
    }

    Keyboard.dismiss();
    setLoading(true);
    setError(null);

    try {
      const result = await fetchWeatherByCity(searchCity.trim());
      setWeather(result);
    } catch (caughtError) {
      setWeather(null);
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Gagal mengambil data cuaca.',
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    handleSearch('Bandung');
  }, []);

  const weatherInfo = weather ? getWeatherInfo(weather.weathercode) : null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.header}>Cek Cuaca</Text>

        <View style={styles.searchBox}>
          <TextInput
            style={styles.input}
            value={city}
            onChangeText={setCity}
            placeholder="Masukkan nama kota..."
            placeholderTextColor="#94a3b8"
            returnKeyType="search"
            onSubmitEditing={() => handleSearch(city)}
          />
          <TouchableOpacity
            style={styles.searchButton}
            onPress={() => handleSearch(city)}
            activeOpacity={0.8}
          >
            <Ionicons name="search" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {loading && (
          <View style={styles.stateContainer}>
            <ActivityIndicator size="large" color="#38bdf8" />
          </View>
        )}

        {!loading && error && (
          <View style={styles.stateContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!loading && weather && weatherInfo && (
          <View style={styles.card}>
            <Text style={styles.location}>
              {weather.city}, {weather.country}
            </Text>
            <Ionicons
              name={weatherInfo.icon}
              size={84}
              color="#facc15"
              style={styles.weatherIcon}
            />
            <Text style={styles.temperature}>
              {Math.round(weather.temperature)}°C
            </Text>
            <Text style={styles.description}>{weatherInfo.label}</Text>

            <View style={styles.detailRow}>
              <Ionicons
                name="speedometer-outline"
                size={20}
                color="#e2e8f0"
              />
              <Text style={styles.detailText}>
                Angin: {weather.windspeed} km/j
              </Text>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 24,
    marginBottom: 24,
    fontSize: 26,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  searchBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 8,
  },
  input: {
    flex: 1,
    height: 44,
    paddingHorizontal: 12,
    color: '#f8fafc',
  },
  searchButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#0284c7',
  },
  stateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: '#f87171',
    fontSize: 16,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    marginTop: 28,
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  location: {
    fontSize: 22,
    color: '#e2e8f0',
    textAlign: 'center',
  },
  weatherIcon: {
    marginTop: 18,
  },
  temperature: {
    marginTop: 8,
    fontSize: 56,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  description: {
    marginTop: 4,
    fontSize: 18,
    color: '#94a3b8',
  },
  detailRow: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#334155',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  detailText: {
    marginLeft: 8,
    color: '#e2e8f0',
  },
});
