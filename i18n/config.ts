import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

const resources = {
  en: {
    translation: {
      appName: 'Dominican Explorer',
      searchPlaceholder: 'Search towns, cities, or activities',
      donate: 'Keep Our Beaches Clean — Donate $9',
      donateSub: 'Your support funds cleanups and education programs.',
      login: 'Login',
      continue: 'Continue',
      bestPlaces: 'Best Places to Visit',
      exploreByCategory: 'Explore by Category',
      map: 'Map',
      results: 'Results',
      nearestHospital: 'Nearest Hospital',
      directions: 'Directions',
      website: 'Website',
      emergencyNumbers: 'Emergency Numbers',
      embassiesTitle: 'Embassies (Santo Domingo)'
    }
  },
  es: {
    translation: {
      appName: 'Explorador Dominicano',
      searchPlaceholder: 'Busca pueblos, ciudades o actividades',
      donate: 'Mantén Nuestras Playas Limpias — Dona $9',
      donateSub: 'Tu apoyo financia limpiezas y educación.',
      login: 'Iniciar sesión',
      continue: 'Continuar',
      bestPlaces: 'Mejores lugares para visitar',
      exploreByCategory: 'Explorar por categoría',
      map: 'Mapa',
      results: 'Resultados',
      nearestHospital: 'Hospital más cercano',
      directions: 'Indicaciones',
      website: 'Sitio web',
      emergencyNumbers: 'Números de emergencia',
      embassiesTitle: 'Embajadas (Santo Domingo)'
    }
  },
  de: {
    translation: {
      appName: 'Dominikanischer Entdecker',
      searchPlaceholder: 'Suche Städte, Orte oder Aktivitäten',
      donate: 'Haltet unsere Strände sauber — Spende $9',
      donateSub: 'Deine Hilfe finanziert Aufräum- und Bildungsprogramme.',
      login: 'Anmelden',
      continue: 'Weiter',
      bestPlaces: 'Beste Orte zu besuchen',
      exploreByCategory: 'Nach Kategorie erkunden',
      map: 'Karte',
      results: 'Ergebnisse',
      nearestHospital: 'Nächstes Krankenhaus',
      directions: 'Route',
      website: 'Webseite',
      emergencyNumbers: 'Notrufnummern',
      embassiesTitle: 'Botschaften (Santo Domingo)'
    }
  }
};

const language = Localization.getLocales()[0]?.languageCode || 'en';

export function initI18n() {
  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      resources,
      lng: ['en','es','de'].includes(language) ? language : 'en',
      fallbackLng: 'en',
      interpolation: { escapeValue: false }
    });
  }
}

export default i18n;
