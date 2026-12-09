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
import { Ionicons } from '@expo/vector-icons';
import { useColors, iconColors } from '../theme';

const API_URL =
  'https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json';

export default function ListScreen({ navigation }) {
  const colors = useColors(); // açık/koyu moda göre renkler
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
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={{ color: colors.textLight }}>Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Arama kutusu: solda büyüteç ikonu, sağda yazı alanı */}
      <View style={[styles.searchBox, { backgroundColor: colors.card }]}>
        <Ionicons name="search" size={20} color={colors.textLight} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder="Üniversite ara..."
          placeholderTextColor={colors.textLight}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.name}
        renderItem={({ item, index }) => (
          // Satıra dokununca kaydı navigasyon parametresiyle Detay'a gönder
          <TouchableOpacity
            style={[styles.row, { backgroundColor: colors.card }]}
            onPress={() => navigation.navigate('Detay', { university: item })}
          >
            {/* Kanal evi ikonu: rengi sıraya göre iconColors dizisinden gelir.
                % 5 → 5 renk bitince baştan başlar (0,1,2,3,4,0,1,...) */}
            <View style={[styles.icon, { backgroundColor: iconColors[index % 5] }]}>
              <Text style={styles.iconText}>{item.name[0]}</Text>
            </View>

            {/* Ortada ad, alan adı ve şehir; flex: 1 kalan genişliği kaplar */}
            <View style={styles.info}>
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              <Text style={{ color: colors.textLight }}>{item.domains[0]}</Text>
              {item['state-province'] ? (
                <Text style={{ color: colors.textLight }}>{item['state-province']}</Text>
              ) : null}
            </View>

            {/* Sağdaki ok: satırın açılabildiğini gösterir */}
            <Ionicons name="chevron-forward" size={20} color={colors.textLight} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// Renk dışındaki sabit stiller (boyut, boşluk, köşe). Renkler yukarıda colors'tan veriliyor.
const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  searchBox: {
    flexDirection: 'row', // ikon ve yazı alanı yan yana
    alignItems: 'center',
    margin: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  input: { flex: 1, paddingVertical: 10, marginLeft: 8, fontSize: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
  },
  icon: {
    width: 40,
    height: 40,
    borderTopLeftRadius: 12, // üstü yuvarlak, altı düz: kanal evi çatısı gibi
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: { color: '#1B2A3A', fontWeight: 'bold', fontSize: 18 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold' },
});
