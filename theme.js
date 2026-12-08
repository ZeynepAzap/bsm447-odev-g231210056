// Uygulamanın ortak renkleri (tasarım: "Kanal evleri").
// Telefon açık moddaysa lightColors, karanlık moddaysa darkColors kullanılır.
import { useColorScheme } from 'react-native';

// Açık mod renkleri
export const lightColors = {
  background: '#F4F1EA', // ekran arka planı (açık bej)
  card: '#FFFFFF', // kartlar
  header: '#1B2A3A', // başlık çubuğu (lacivert)
  headerText: '#FFFFFF',
  text: '#1B2A3A', // ana yazı
  textLight: '#6C7F93', // açıklama yazıları
  border: '#E2DDD2', // ince çizgiler
  accent: '#E9B44C', // vurgu rengi (hardal sarısı)
};

// Karanlık mod renkleri
export const darkColors = {
  background: '#1B2A3A', // koyu lacivert
  card: '#243649',
  header: '#16222F',
  headerText: '#F1EDE4',
  text: '#F1EDE4',
  textLight: '#9FB0C2',
  border: '#2F4459',
  accent: '#E9B44C',
};

// Kanal evlerinin renkleri: listede her satırın ikonu sırayla bu renklerden birini alır
export const iconColors = ['#9C8ADE', '#F36C21', '#E9B44C', '#6FB3A8', '#E5737A'];

// Ekranlar bu fonksiyonu çağırır: telefonun moduna göre doğru renk setini verir.
// useColorScheme() telefon karanlık moddaysa 'dark', değilse 'light' döner.
export function useColors() {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkColors : lightColors;
}
