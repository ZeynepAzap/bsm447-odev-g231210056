import { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getTercihListesi, cikar } from '../storage/tercihListesi';

export default function SavedScreen({ navigation }) {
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
    <View style={styles.container}>
      <FlatList
        data={list}
        keyExtractor={(item) => item.name}
        // Liste boşken FlatList bu bileşeni gösterir
        ListEmptyComponent={
          <Text style={styles.empty}>
            Tercih listen boş. Liste ekranından bir üniversiteyi açıp "Kaydet"e basabilirsin.
          </Text>
        }
        // index 0'dan başlar; ekranda 1., 2., 3. diye göstermek için +1
        renderItem={({ item, index }) => (
          <View style={styles.row}>
            {/* Detay, App.js'teki ana Stack'te; sekmeden de aynı adla açılıyor */}
            <TouchableOpacity
              style={styles.info}
              onPress={() => navigation.navigate('Detay', { university: item })}
            >
              <Text style={styles.name}>{index + 1}. {item.name}</Text>
              <Text style={styles.sub}>{item.domains[0]}</Text>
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
  container: { flex: 1, backgroundColor: '#fff' },
  row: {
    flexDirection: 'row', // bilgi solda, düğme sağda
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  info: { flex: 1, marginRight: 8 }, // kalan genişliği bilgi alanı kaplasın
  name: { fontSize: 16, fontWeight: 'bold' },
  sub: { color: '#666' },
  removeBtn: { backgroundColor: '#d9534f', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  removeText: { color: '#fff', fontWeight: 'bold' },
  empty: { textAlign: 'center', color: '#666', marginTop: 40, paddingHorizontal: 24 },
});
