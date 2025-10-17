import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Platform, Pressable } from 'react-native';
import MapView, { Marker, UrlTile } from 'react-native-maps';
import * as Location from 'expo-location';
import { useLocalSearchParams } from 'expo-router';
import hospitals from '../data/hospitals.json';
import { useTranslation } from 'react-i18next';

export default function MapScreen() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ lat?: string; lng?: string; name?: string }>();
  const [region, setRegion] = useState({ latitude: 18.7357, longitude: -70.1627, latitudeDelta: 6, longitudeDelta: 6 });
  const [user, setUser] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setUser({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      }
    })();
  }, []);

  useEffect(() => {
    if (params.lat && params.lng) {
      const lat = parseFloat(String(params.lat));
      const lng = parseFloat(String(params.lng));
      setRegion({ latitude: lat, longitude: lng, latitudeDelta: 0.2, longitudeDelta: 0.2 });
    }
  }, [params.lat, params.lng]);

  const nearestHospital = useMemo(() => {
    const base = params.lat && params.lng
      ? { latitude: parseFloat(String(params.lat)), longitude: parseFloat(String(params.lng)) }
      : user;
    if (!base) return null;
    let best = null as any;
    let bestD = Infinity;
    for (const h of hospitals.items as any[]) {
      const d = Math.hypot(h.lat - base.latitude, h.lng - base.longitude);
      if (d < bestD) { bestD = d; best = h; }
    }
    return best;
  }, [user, params.lat, params.lng]);

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={region}
        region={region}
        onRegionChangeComplete={setRegion as any}
      >
        {/* OSM tiles for no-key maps */}
        <UrlTile
          urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          zIndex={-1}
        />
        {params.lat && params.lng && (
          <Marker coordinate={{ latitude: parseFloat(String(params.lat)), longitude: parseFloat(String(params.lng)) }} title={String(params.name || 'Destination')} />
        )}
        {user && <Marker coordinate={user} pinColor="#2DD4BF" title="You" />}
        {nearestHospital && (
          <Marker coordinate={{ latitude: nearestHospital.lat, longitude: nearestHospital.lng }} pinColor="#EF4444" title={nearestHospital.name} description={nearestHospital.address} />
        )}
      </MapView>
      {nearestHospital && (
        <View style={{ position: 'absolute', left: 12, right: 12, bottom: 20, backgroundColor: 'white', borderRadius: 12, padding: 12, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8 }}>
          <Text style={{ fontWeight: '800' }}>{t('nearestHospital')}</Text>
          <Text>{nearestHospital.name}</Text>
          <Text>{nearestHospital.phone}</Text>
          <Pressable onPress={() => {
            const url = Platform.select({
              ios: `maps://app?daddr=${nearestHospital.lat},${nearestHospital.lng}`,
              android: `geo:0,0?q=${nearestHospital.lat},${nearestHospital.lng}(${encodeURIComponent(nearestHospital.name)})`,
              default: `https://www.google.com/maps/dir/?api=1&destination=${nearestHospital.lat},${nearestHospital.lng}`
            });
            // @ts-ignore
            import('expo-linking').then(({ default: Linking }) => Linking.openURL(url!));
          }} style={{ marginTop: 8, backgroundColor: '#10B981', padding: 10, borderRadius: 8, alignItems: 'center' }}>
            <Text style={{ color: 'white', fontWeight: '700' }}>{t('directions')}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
