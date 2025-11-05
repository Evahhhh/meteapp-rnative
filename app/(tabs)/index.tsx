import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "@/components/SearchBar";
import HourlySlider from "@/components/HourlySlider";
import { fetchCurrentWeather, fetchForecast } from "@/services/weather.service";
import { Link } from "expo-router";
import { useCity } from "@/context/CityContext";
import { ICONS } from "@/services/iconMap";

export default function HomeScreen() {
  const { city, setCity } = useCity();
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState<any>(null);
  const [hourly, setHourly] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load(cityName: string) {
    try {
      setLoading(true);
      setError(null);
      const cur = await fetchCurrentWeather(cityName);
      setCurrent(cur);
      const f = await fetchForecast(cityName);
      const hours = (f.list || []).slice(0, 16).map((it: any) => ({
        dt: it.dt,
        temp: it.main.temp,
        icon: it.weather?.[0]?.icon,
        description: it.weather?.[0]?.description,
      }));
      setHourly(hours);
    } catch (e: any) {
      console.warn(e);
      setError(e.message ?? "Erreur");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(city);
  }, [city]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#E6F0FF" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <SearchBar
            value={city}
            onChangeText={(c) => setCity(c)} 
            onSubmit={(c) => setCity(c)}
          />
          <Link href="/forecast" style={styles.link}>
            Prévisions
          </Link>
        </View>

        {loading && <ActivityIndicator size="large" style={{ marginTop: 40 }} />}
        {error && <Text style={styles.error}>{error}</Text>}

        {current && (
          <View style={styles.main}>
            <Text style={styles.city}>
              {current.name}, {current.sys?.country}
            </Text>
            <Text style={styles.temp}>{Math.round(current.main.temp)}°C</Text>
            <Text style={styles.desc}>{current.weather?.[0]?.description}</Text>
            {current.weather?.[0]?.icon && (() => {
              try {
                const iconCode = current.weather?.[0]?.icon;
                const src = ICONS[iconCode] || ICONS["unknown"];
                return <Image source={src} style={styles.icon} />;
              } catch {
                return null;
              }
            })()}
          </View>
        )}

        <Text style={styles.sectionTitle}>Heures à venir</Text>
        <HourlySlider hours={hourly} />
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  link: {
    padding: 8,
    alignSelf: "flex-end",
    backgroundColor: "#007AFF",
    color: "white",
    borderRadius: 8,
    fontWeight: "600",
  } as any,
  main: { marginTop: 18, alignItems: "center" },
  city: { fontSize: 20, fontWeight: "800" },
  temp: { fontSize: 48, fontWeight: "900" },
  desc: { fontSize: 16, opacity: 0.95 },
  icon: { width: 120, height: 120, marginTop: 8 },
  sectionTitle: { marginTop: 16, fontWeight: "800", fontSize: 16 },
  error: { color: "red", marginTop: 12 },
});
