import { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getTercihListesi } from '../storage/tercihListesi';

export default function SavedScreen({ navigation }) {
  const [list, setList] = useState([]); // kayıtlı üniversiteler

  // Sekmeye her dönüldüğünde listeyi AsyncStorage'dan yeniden oku
  // (Detay'da Kaydet/Çıkar yapılınca liste güncel görünsün diye)
  useFocusEffect(
    useCallback(() => {
      getTercihListesi().then(setList);
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={list}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          // Detay, App.js'teki ana Stack'te; sekmeden de aynı adla açılıyor
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Detay', { university: item })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.sub}>{item.domains[0]}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  row: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  name: { fontSize: 16, fontWeight: 'bold' },
  sub: { color: '#666' },
});
