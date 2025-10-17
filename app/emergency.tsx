import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import emergency from '../data/emergency.json';
import { useTranslation } from 'react-i18next';

export default function EmergencyScreen() {
  const { t } = useTranslation();
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '800', marginBottom: 8 }}>{t('emergencyNumbers')}</Text>
      <Text style={{ marginBottom: 16 }}>911 (national). Tourist Police (POLITUR/CESTUR): 809-222-2026</Text>

      {emergency.regions.map((r) => (
        <View key={r.name} style={{ marginBottom: 16, backgroundColor: '#F8FAFC', padding: 12, borderRadius: 10 }}>
          <Text style={{ fontWeight: '800', fontSize: 18, marginBottom: 6 }}>{r.name}</Text>
          {r.entries.map((e) => (
            <View key={e.name+e.type} style={{ marginBottom: 6 }}>
              <Text style={{ fontWeight: '700' }}>{e.type}: {e.name}</Text>
              <Text>{e.phone} • {e.notes}</Text>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}
