import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, Linking } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';

const COLORS = {
  sea: '#00B4D8',
  sand: '#FFD166',
  palm: '#06D6A0',
  coral: '#EF476F',
  sky: '#118AB2',
  sun: '#FF9F1C',
  ink: '#073B4C'
};

const heroImages = [
  // Wikimedia/official sources for authenticity
  'https://upload.wikimedia.org/wikipedia/commons/6/6a/Playa_Rinc%C3%B3n%2C_Saman%C3%A1%2C_Rep%C3%BAblica_Dominicana.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/8/82/B%C3%A1varo_Beach%2C_Punta_Cana.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/9/9c/Bahia_de_las_Aguilas_from_above.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/1/1a/Salto_El_Limon.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/0/0d/Los_Tres_Ojos_-_Laguna.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/c/c4/Pico_Duarte_Trig.JPG'
];

export default function HomeScreen() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const tiles = useMemo(() => heroImages.map((uri, i) => (
    <Image
      key={i}
      source={{ uri }}
      style={{ width: '48%', aspectRatio: 1, borderRadius: 16, marginBottom: 12 }}
      contentFit="cover"
      cachePolicy="memory-disk"
    />
  )), []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Top Nav */}
      <LinearGradient colors={[COLORS.sea, COLORS.sky]} start={{x:0,y:0}} end={{x:1,y:1}} style={{ paddingTop: 56, paddingHorizontal: 16, paddingBottom: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ color: 'white', fontSize: 24, fontWeight: '800' }}>{t('appName')}</Text>
          <View style={{ flexDirection: 'row' }}>
            <Pressable onPress={() => router.push('/emergency')} style={{ backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, marginRight: 8 }}>
              <Text style={{ color: 'white', fontWeight: '700' }}>911</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/embassies')} style={{ backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, marginRight: 8 }}>
              <Text style={{ color: 'white', fontWeight: '700' }}>Embassies</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/map')} style={{ backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12 }}>
              <Text style={{ color: 'white', fontWeight: '700' }}>{t('map')}</Text>
            </Pressable>
          </View>
        </View>
        {/* Language Switcher */}
        <View style={{ marginTop: 8, flexDirection: 'row', gap: 8 }}>
          {['en','es','de'].map((lng) => (
            <Pressable key={lng} onPress={() => i18n.changeLanguage(lng)} style={{ backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 10, marginRight: 8 }}>
              <Text style={{ color: 'white', fontWeight: '700' }}>{lng.toUpperCase()}</Text>
            </Pressable>
          ))}
        </View>
        {/* Search Bar under nav */}
        <View style={{ marginTop: 12, backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 }}>
          <TextInput
            placeholder={t('searchPlaceholder')}
            value={query}
            onChangeText={setQuery}
            style={{ fontSize: 16 }}
            onSubmitEditing={() => router.push({ pathname: '/search', params: { q: query } })}
            returnKeyType="search"
          />
        </View>
      </LinearGradient>

      {/* Donation CTA */}
      <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
        <Pressable
          onPress={() => Linking.openURL('https://donate.stripe.com/test_4gw5nD3XW2wQ0wQeUU')}
          style={{ backgroundColor: COLORS.coral, borderRadius: 16, padding: 16 }}
        >
          <Text style={{ color: 'white', fontWeight: '800', fontSize: 18 }}>{t('donate')}</Text>
          <Text style={{ color: 'white', marginTop: 4 }}>{t('donateSub')}</Text>
        </Pressable>
      </View>

      {/* Login on Home */}
      <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: '700', color: COLORS.ink, marginBottom: 8 }}>{t('login')}</Text>
        <View style={{ backgroundColor: '#F1FAFE', borderRadius: 12, padding: 12 }}>
          <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={{ padding: 10, backgroundColor: 'white', borderRadius: 8, marginBottom: 8 }} />
          <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={{ padding: 10, backgroundColor: 'white', borderRadius: 8 }} />
          <Pressable onPress={() => alert('Logged in (demo)')} style={{ marginTop: 10, backgroundColor: COLORS.palm, padding: 12, borderRadius: 10, alignItems: 'center' }}>
            <Text style={{ color: 'white', fontWeight: '700' }}>{t('continue')}</Text>
          </Pressable>
        </View>
      </View>

      {/* Hero collage */}
      <View style={{ paddingHorizontal: 16, marginTop: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: '800', color: COLORS.ink, marginBottom: 12 }}>{t('bestPlaces')}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {tiles}
        </View>
      </View>

      {/* Quick links */}
      <View style={{ paddingHorizontal: 16, marginTop: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.ink, marginBottom: 12 }}>{t('exploreByCategory')}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['Beaches','Mountains','Lakes','Caves','Waterfalls','Deserts','Rivers','Historic','Towns'].map((c) => (
            <Pressable key={c} onPress={() => router.push({ pathname: '/search', params: { category: c } })} style={{ backgroundColor: COLORS.sand, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, marginRight: 10 }}>
              <Text style={{ fontWeight: '700', color: COLORS.ink }}>{c}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}
