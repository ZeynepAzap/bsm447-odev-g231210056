import { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { getTercihListesi, cikar } from '../storage/tercihListesi';
import { useColors, iconColors } from '../theme';

export default function SavedScreen({ navigation }) {
  const colors = useColors(); // açık/koyu moda göre renkler
  const [list, setList] = useState([]); // kayıtlı üniversiteler

  // Sekmeye her dönüldüğünde listeyi AsyncStorage'dan yeniden oku
  // (Detay'da Kaydet/Çıkar yapılınca liste güncel görünsün diye)
  useFocusEffect(
    useCallback(() => {
      getTercihListesi().then(setList);
    }, [])
  );

  // Üniversiteyi AsyncStorage'dan siler, sonra ekrandaki listeyi tazeler
  const handleCikar = async (name) => {
    await cikar(name);
    setList(await getTercihListesi());
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={list}
        keyExtractor={(item) => item.name}
        contentContainerStyle={{ paddingTop: 12 }}
        // Liste boşken FlatList bu bileşeni gösterir
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="heart-outline" size={48} color={colors.textLight} />
            <Text style={[styles.empty, { color: colors.textLight }]}>
              Tercih listen boş. Liste ekranından bir üniversiteyi açıp "Kaydet"e basabilirsin.
            </Text>
          </View>
        }
        // index 0'dan başlar; ekranda 1, 2, 3 diye göstermek için +1
        renderItem={({ item, index }) => (
          <View style={[styles.row, { backgroundColor: colors.card }]}>
            {/* Sıra numarası, Liste'deki gibi renkli kanal evi kutusunda */}
            <View style={[styles.icon, { backgroundColor: iconColors[index % 5] }]}>
              <Text style={styles.iconText}>{index + 1}</Text>
            </View>

            {/* Detay, App.js'teki ana Stack'te; sekmeden de aynı adla açılıyor */}
            <TouchableOpacity
              style={styles.info}
              onPress={() => navigation.navigate('Detay', { university: item })}
            >
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              <Text style={{ color: colors.textLight }}>{item.domains[0]}</Text>
            </TouchableOpacity>

            {/* Her satırın yanında ayrı Çıkar düğmesi */}
            <TouchableOpacity style={styles.removeBtn} onPress={() => handleCikar(item.name)}>
              <Text style={styles.removeText}>Çıkar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  row: {
    flexDirection: 'row', // numara solda, bilgi ortada, düğme sağda
    alignItems: 'center',
    marginHorizontal: 12,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
  },
  icon: {
    width: 40,
    height: 40,
    borderTopLeftRadius: 12, // kanal evi çatısı gibi
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: { color: '#1B2A3A', fontWeight: 'bold', fontSize: 18 },
  info: { flex: 1, marginRight: 8 }, // kalan genişliği bilgi alanı kaplasın
  name: { fontSize: 16, fontWeight: 'bold' },
  removeBtn: { backgroundColor: '#E5737A', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  removeText: { color: '#1B2A3A', fontWeight: 'bold' },
  emptyBox: { alignItems: 'center', marginTop: 60, paddingHorizontal: 24 },
  empty: { textAlign: 'center', marginTop: 12 },
});
