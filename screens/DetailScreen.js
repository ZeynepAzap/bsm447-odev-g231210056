import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Linking, Share, StyleSheet } from 'react-native';
import { isKayitli, ekle, cikar } from '../storage/tercihListesi';

export default function DetailScreen({ route }) {
  // Liste ekranından gönderilen üniversite kaydını parametreden alıyoruz
  const { university } = route.params;

  // Bu üniversite tercih listesinde mi? Düğmenin yazısını bu belirler
  const [kayitli, setKayitli] = useState(false);

  // Ekran açılınca AsyncStorage'a bakıp üniversitenin kayıtlı olup olmadığını öğreniyoruz
  useEffect(() => {
    isKayitli(university.name).then(setKayitli);
  }, [university.name]);

  // "Kaydet / Çıkar" düğmesi: listede yoksa ekler, varsa çıkarır
  const toggleKayit = async () => {
    if (kayitli) {
      await cikar(university.name);
      setKayitli(false);
    } else {
      await ekle(university);
      setKayitli(true);
    }
  };

  // "Web sitesini aç" düğmesi: ilk web adresini telefonun tarayıcısında açar
  const openWebsite = () => {
    Linking.openURL(university.web_pages[0]);
  };

  // "Paylaş" düğmesi: telefonun paylaşım menüsünü açar (WhatsApp, e-posta vb.)
  const shareUniversity = () => {
    // Paylaşılacak metin: üniversite adı, ülke ve web sitesi alt alta
    const message =
      university.name + '\n' +
      'Ülke: ' + university.country + '\n' +
      'Web sitesi: ' + (university.web_pages[0] || '-');

    Share.share({ message: message });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{university.name}</Text>

      {/* Ülke bilgisi */}
      <Text style={styles.label}>Ülke</Text>
      <Text style={styles.value}>{university.country}</Text>

      {/* Alan adları: birden fazla olabilir, virgülle birleştiriyoruz */}
      <Text style={styles.label}>Alan adı</Text>
      <Text style={styles.value}>{university.domains.join(', ')}</Text>

      {/* Web sayfaları: her biri ayrı satırda */}
      <Text style={styles.label}>Web sitesi</Text>
      {university.web_pages.map((page) => (
        <Text key={page} style={styles.value}>{page}</Text>
      ))}

      {/* Web sitesi varsa düğmeyi göster */}
      {university.web_pages.length > 0 ? (
        <TouchableOpacity style={styles.button} onPress={openWebsite}>
          <Text style={styles.buttonText}>Web sitesini aç</Text>
        </TouchableOpacity>
      ) : null}

      {/* Paylaş düğmesi */}
      <TouchableOpacity style={styles.button} onPress={shareUniversity}>
        <Text style={styles.buttonText}>Paylaş</Text>
      </TouchableOpacity>

      {/* Kaydet / Çıkar düğmesi: kayıtlıysa kırmızı "Çıkar", değilse yeşil "Kaydet" */}
      <TouchableOpacity
        style={[styles.button, kayitli ? styles.removeButton : styles.saveButton]}
        onPress={toggleKayit}
      >
        <Text style={styles.buttonText}>
          {kayitli ? 'Tercih listemden çıkar' : 'Tercih listeme kaydet'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  label: { marginTop: 10, fontWeight: 'bold', color: '#333' },
  value: { color: '#555' },
  button: {
    marginTop: 20,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#1e6fd9',
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  saveButton: { backgroundColor: '#2e9e4f' },
  removeButton: { backgroundColor: '#d93b3b' },
});
