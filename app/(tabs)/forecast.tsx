import React, { useEffect, useState } from "react";
import {
  ScrollView,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  Image,
} from "react-native";
import SearchBar from "@/components/SearchBar";
import { fetchForecast } from "@/services/weather.service";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCity } from "@/context/CityContext";

export default function ForecastScreen() {
  const { city, setCity } = useCity();
  const [loading, setLoading] = useState(false);
  const [days, setDays] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function load(cityName: string) {
    try {
      setLoading(true);
      setError(null);
      const f = await fetchForecast(cityName);
      const map: Record<string, any[]> = {};
      (f.list || []).forEach((it: any) => {
        const d = new Date(it.dt * 1000);
        const key = d.toISOString().slice(0, 10);
        map[key] = map[key] || [];
        map[key].push(it);
      });
      const result = Object.keys(map).map((key) => {
        const arr = map[key];
        const temps = arr.map((a: any) => a.main.temp);
        const freq: Record<string, number> = {};
        arr.forEach((a: any) => {
          const code = a.weather?.[0]?.icon ?? "na";
          freq[code] = (freq[code] || 0) + 1;
        });
        const icon = Object.keys(freq).sort((a, b) => freq[b] - freq[a])[0];
        const desc = arr[0]?.weather?.[0]?.description;
        const dateLabel = new Date(key).toLocaleDateString("fr-FR", {
          weekday: "short",
          day: "numeric",
          month: "short",
        });
        return {
          dateLabel,
          min: Math.min(...temps),
          max: Math.max(...temps),
          iconCode: icon,
          description: desc,
        };
      });
      setDays(result);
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
    <SafeAreaView style={styles.container}>
      <SearchBar
        value={city} 
        onChangeText={(c) => setCity(c)}
        onSubmit={(c) => setCity(c)}
      />


      <Text style={styles.title}>Prévisions</Text>

      {loading && <ActivityIndicator style={{ marginTop: 20 }} />}
      {error && <Text style={styles.error}>{error}</Text>}

      <ScrollView contentContainerStyle={{ paddingVertical: 12 }}>
        {days.map((d, i) => (
          <View key={i} style={styles.dayRow}>
            <Text style={styles.temp}>{Math.round(d.max)}°</Text>
            <View style={styles.info}>
              <Text style={styles.date}>{d.dateLabel}</Text>
              <Text style={styles.desc}>{d.description}</Text>
            </View>
            <Image
              source={{
                uri: `https://openweathermap.org/img/wn/${d.iconCode}@2x.png`,
              }}
              style={styles.icon}
            />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#E6F0FF",
  },
  title: { fontSize: 20, fontWeight: "800", marginTop: 8 },
  error: { color: "red", marginTop: 8 },
  dayRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#DCE6FF",
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
  },
  temp: { fontSize: 24, fontWeight: "700", width: 60, textAlign: "left" },
  info: { flex: 1, marginHorizontal: 12 },
  date: { fontSize: 16, fontWeight: "600" },
  desc: { fontSize: 14, color: "#555" },
  icon: { width: 50, height: 50 },
});
