import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

const API_URL =
  'https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json';

export default function ListScreen({ navigation }) {
  const [universities, setUniversities] = useState([]); // Hollanda üniversiteleri
  const [search, setSearch] = useState(''); // arama kutusundaki yazı
  const [loading, setLoading] = useState(true);

  // Veriyi yalnızca bir kez, ekran ilk açıldığında çekiyoruz
  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        // 10 binden fazla kayıttan sadece Hollanda (NL) olanları al
        const nl = data.filter((item) => item.alpha_two_code === 'NL');
        setUniversities(nl);
      })
      .catch((error) => console.log('Veri çekilemedi:', error))
      .finally(() => setLoading(false));
  }, []);

  // Arama: büyük/küçük harfe duyarsız
  const filtered = universities.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Üniversite ara..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          // Satıra dokununca kaydı navigasyon parametresiyle Detay'a gönder
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Detay', { university: item })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.sub}>{item.domains[0]}</Text>
            {item['state-province'] ? (
              <Text style={styles.sub}>{item['state-province']}</Text>
            ) : null}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  input: {
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  row: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  name: { fontSize: 16, fontWeight: 'bold' },
  sub: { color: '#666' },
});
