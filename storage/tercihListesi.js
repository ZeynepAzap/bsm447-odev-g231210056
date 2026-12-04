import AsyncStorage from '@react-native-async-storage/async-storage';

// Tercih listesinin telefonda saklandığı anahtar
const KEY = 'tercihListem';

// Kayıtlı listeyi okur; hiç kayıt yoksa boş dizi döner
export async function getTercihListesi() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

// Listeyi diziden JSON metnine çevirip kalıcı olarak yazar
async function saveTercihListesi(list) {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}

// Üniversite listede mi? (üniversiteleri adlarına göre ayırt ediyoruz)
export async function isKayitli(name) {
  const list = await getTercihListesi();
  return list.some((u) => u.name === name);
}

// Üniversiteyi listeye ekler (zaten varsa tekrar eklemez)
export async function ekle(university) {
  const list = await getTercihListesi();
  if (!list.some((u) => u.name === university.name)) {
    list.push(university);
    await saveTercihListesi(list);
  }
}

// Üniversiteyi listeden çıkarır
export async function cikar(name) {
  const list = await getTercihListesi();
  await saveTercihListesi(list.filter((u) => u.name !== name));
}
