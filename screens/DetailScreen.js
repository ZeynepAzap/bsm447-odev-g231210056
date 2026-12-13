import { useState, useEffect } from 'react';
import { ScrollView, View, Text, TouchableOpacity, Linking, Share, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { isKayitli, ekle, cikar } from '../storage/tercihListesi';
import { useColors, buttonColors } from '../theme';

export default function DetailScreen({ route }) {
  const colors = useColors(); // açık/koyu moda göre renkler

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
    // ScrollView: içerik uzunsa küçük ekranda kaydırılabilsin
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
      {/* Bilgi kartı */}
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.name, { color: colors.text }]}>{university.name}</Text>

        {/* Ülke bilgisi */}
        <Text style={[styles.label, { color: colors.accent }]}>Ülke</Text>
        <Text style={[styles.value, { color: colors.text }]}>{university.country}</Text>

        {/* Alan adları: birden fazla olabilir, virgülle birleştiriyoruz */}
        <Text style={[styles.label, { color: colors.accent }]}>Alan adı</Text>
        <Text style={[styles.value, { color: colors.text }]}>{university.domains.join(', ')}</Text>

        {/* Web sayfaları: her biri ayrı satırda */}
        <Text style={[styles.label, { color: colors.accent }]}>Web sitesi</Text>
        {university.web_pages.map((page) => (
          <Text key={page} style={[styles.value, { color: colors.text }]}>{page}</Text>
        ))}
      </View>

      {/* Web sitesi varsa düğmeyi göster */}
      {university.web_pages.length > 0 ? (
        <TouchableOpacity style={[styles.button, { backgroundColor: buttonColors.web }]} onPress={openWebsite}>
          <Ionicons name="globe-outline" size={20} color={buttonColors.text} />
          <Text style={styles.buttonText}>Web sitesini aç</Text>
        </TouchableOpacity>
      ) : null}

      {/* Paylaş düğmesi */}
      <TouchableOpacity style={[styles.button, { backgroundColor: buttonColors.share }]} onPress={shareUniversity}>
        <Ionicons name="share-social-outline" size={20} color={buttonColors.text} />
        <Text style={styles.buttonText}>Paylaş</Text>
      </TouchableOpacity>

      {/* Kaydet / Çıkar düğmesi: kayıtlıysa pembe "Çıkar", değilse turuncu "Kaydet" */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: kayitli ? buttonColors.remove : buttonColors.save }]}
        onPress={toggleKayit}
      >
        <Ionicons name={kayitli ? 'heart-dislike' : 'heart'} size={20} color={buttonColors.text} />
        <Text style={styles.buttonText}>
          {kayitli ? 'Tercih listemden çıkar' : 'Tercih listeme kaydet'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16 },
  card: { padding: 16, borderRadius: 12, marginBottom: 8 },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  label: { marginTop: 12, fontSize: 12, fontWeight: 'bold' },
  value: { fontSize: 15, marginTop: 2 },
  button: {
    flexDirection: 'row', // ikon ve yazı yan yana
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    padding: 14,
    borderRadius: 10,
  },
  buttonText: { color: buttonColors.text, fontWeight: 'bold', fontSize: 16, marginLeft: 8 },
});
