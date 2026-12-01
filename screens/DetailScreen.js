import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';

export default function DetailScreen({ route }) {
  // Liste ekranından gönderilen üniversite kaydını parametreden alıyoruz
  const { university } = route.params;

  // "Web sitesini aç" düğmesi: ilk web adresini telefonun tarayıcısında açar
  const openWebsite = () => {
    Linking.openURL(university.web_pages[0]);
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
});
