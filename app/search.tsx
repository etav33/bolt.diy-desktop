import React, { useMemo } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import data from '../data/places.json';
import { useTranslation } from 'react-i18next';

export default function SearchScreen() {
  const params = useLocalSearchParams<{ q?: string; category?: string }>();
  const router = useRouter();
  const { t } = useTranslation();
  const q = (params.q || '').toString().toLowerCase();
  const category = (params.category || '').toString().toLowerCase();

  const results = useMemo(() => {
    const items = (data.places as any[]);
    return items.filter((p) => {
      const cityMatch = p.location?.toLowerCase().includes(q);
      const nameMatch = p.name?.toLowerCase().includes(q);
      const activityMatch = p.activities?.join(' ').toLowerCase().includes(q);
      const categoryMatch = category ? p.category?.toLowerCase() === category : true;
      return (q ? (cityMatch || nameMatch || activityMatch) : true) && categoryMatch;
    });
  }, [q, category]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '800', marginBottom: 12 }}>{t('results')} ({results.length})</Text>
      {results.map((p) => (
        <Pressable key={p.id} onPress={() => router.push({ pathname: '/map', params: { lat: String(p.lat), lng: String(p.lng), name: p.name } })} style={{ padding: 12, borderRadius: 12, backgroundColor: '#F8FAFC', marginBottom: 10 }}>
          <Text style={{ fontSize: 16, fontWeight: '700' }}>{p.name}</Text>
          <Text>{p.location} • {p.category}</Text>
          <Text numberOfLines={2} style={{ color: '#475569' }}>{p.description}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
