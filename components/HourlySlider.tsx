import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, Dimensions } from 'react-native';
import { ICONS } from '@/services/iconMap';

type HourItem = {
  dt: number;
  temp: number;
  icon: string;
  description?: string;
};

type Props = {
  hours: HourItem[];
};

export default function HourlySlider({ hours }: Props) {
  const width = Math.max(80, Math.floor(Dimensions.get('window').width * 0.25));
  
  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={hours}
        keyExtractor={(item) => String(item.dt)}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          const date = new Date(item.dt * 1000);
          const hoursLabel = date.getHours().toString().padStart(2, '0') + 'h';
          const src = ICONS[item.icon] || ICONS['unknown'];

          return (
            <View style={[styles.card, { width }]}>
              <Text style={styles.time}>{hoursLabel}</Text>
              <Image source={src} style={styles.icon} resizeMode="contain" />
              <Text style={styles.temp}>{Math.round(item.temp)}°</Text>
              <Text numberOfLines={1} style={styles.desc}>{item.description ?? ''}</Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 12 },
  card: {
    padding: 8,
    alignItems: 'center',
    marginHorizontal: 6,
    borderRadius: 8,
    backgroundColor: '#ffffff10',
  },
  time: { fontWeight: '600', marginBottom: 4 },
  icon: { width: 48, height: 48, marginBottom: 4 },
  temp: { fontSize: 18, fontWeight: '700' },
  desc: { fontSize: 12, opacity: 0.9 },
});
