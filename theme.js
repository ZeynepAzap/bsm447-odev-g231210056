// Uygulamanın ortak renkleri 
// Telefon açık moddaysa lightColors, karanlık moddaysa darkColors kullanılır.
import { useColorScheme } from 'react-native';

// Açık mod renkleri
export const lightColors = {
  background: '#F4F1EA', // ekran arka planı 
  card: '#FFFFFF', // kartlar
  header: '#1B2A3A', // başlık çubuğu 
  headerText: '#FFFFFF',
  text: '#1B2A3A', // ana yazı
  textLight: '#6C7F93', // açıklama yazıları
  accent: '#E9B44C', // vurgu rengi 
};

// Karanlık mod renkleri
export const darkColors = {
  background: '#1B2A3A', 
  card: '#243649',
  header: '#16222F',
  headerText: '#F1EDE4',
  text: '#F1EDE4',
  textLight: '#9FB0C2',
  accent: '#E9B44C',
};

// listede her satırın ikonu sırayla bu renklerden birini alır
export const iconColors = ['#9C8ADE', '#F36C21', '#E9B44C', '#6FB3A8', '#E5737A'];

// Düğme renkleri: açık ve koyu modda aynı kalır
export const buttonColors = {
  web: '#E9B44C', // Web sitesini aç (sarı)
  share: '#6FB3A8', // Paylaş (yeşil)
  save: '#F36C21', // Kaydet (turuncu)
  remove: '#E5737A', // Çıkar (pembe)
  text: '#1B2A3A', // renkli kutuların üstündeki koyu yazı ve ikonlar
};

// Ekranlar bu fonksiyonu çağırır: telefonun moduna göre doğru renk setini verir.
// useColorScheme() telefon karanlık moddaysa 'dark', değilse 'light' döner.
export function useColors() {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkColors : lightColors;
}
