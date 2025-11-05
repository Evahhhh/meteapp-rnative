import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { ICONS } from '@/services/iconMap';

type Props = {
  dateLabel: string;
  min: number;
  max: number;
  iconCode?: string;
  description?: string;
};

export default function DayCard({ dateLabel, min, max, iconCode, description }: Props) {
  const key = iconCode && ICONS[iconCode] ? iconCode : 'unknown';
  const src = ICONS[key];

  return (
    <View style={styles.container}>
      <Text style={styles.date}>{dateLabel}</Text>
      <Image source={src} style={styles.icon} />
      <View style={styles.temps}>
        <Text style={styles.max}>{Math.round(max)}°</Text>
        <Text style={styles.min}>{Math.round(min)}°</Text>
      </View>
      <Text numberOfLines={1} style={styles.desc}>{description ?? ''}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 10,
    marginVertical: 6,
    backgroundColor: '#ffffff08',
    alignItems: 'center',
  },
  date: { fontWeight: '700', marginBottom: 6 },
  icon: { width: 60, height: 60, marginBottom: 6 },
  temps: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  max: { fontWeight: '800', fontSize: 18, marginRight: 8 },
  min: { opacity: 0.85 },
  desc: { marginTop: 6, fontSize: 12, opacity: 0.95 },
});
