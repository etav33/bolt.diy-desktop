import React from 'react';
import { View, Text, ScrollView, Linking, Pressable } from 'react-native';
import emb from '../data/embassies.json';
import { useTranslation } from 'react-i18next';

export default function EmbassiesScreen() {
  const { t } = useTranslation();
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '800', marginBottom: 8 }}>{t('embassiesTitle')}</Text>
      {emb.items.map((e) => (
        <View key={e.country} style={{ marginBottom: 12, backgroundColor: '#F1FAFE', padding: 12, borderRadius: 10 }}>
          <Text style={{ fontWeight: '800' }}>{e.country}</Text>
          <Text>{e.address}</Text>
          <Text>{e.phone}</Text>
          <Pressable onPress={() => Linking.openURL(e.url)} style={{ marginTop: 6 }}>
            <Text style={{ color: '#2563EB' }}>{t('website')}</Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
}
