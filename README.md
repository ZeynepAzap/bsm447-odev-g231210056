# Tercih Hollanda

Hollanda'daki üniversiteleri listeleyen, ayrıntılarını gösteren ve beğenilenleri "Tercih listem"e kaydeden bir React Native (Expo) uygulaması.

BSM447 Mobil Uygulama Geliştirme dönem ödevi.

## Ödev bilgileri

| | |
|---|---|
| **Öğrenci no** | G231210056 |
| **Konu** | K04 · Üniversite Rehberi |
| **Varyant** | c · Hollanda üniversiteleri (`alpha_two_code === 'NL'`) |
| **Ek kural** | 9 · Paylaş |
| **Kalıcı veri yöntemi** | AsyncStorage (anahtar: `tercihListem`) |

**Veri adresi:** https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json

Veri uygulama açılınca bu adresten bir kez çekilir, içinden yalnızca Hollanda (`NL`) kayıtları süzülür ve state'te tutulur. JSON projeye kopyalanmamıştır.

## Ekran görüntüleri

| Liste | Detay | Tercih listem |
|---|---|---|
| <img src="screenshots/liste.png" width="250"> | <img src="screenshots/detay.png" width="250"> | <img src="screenshots/tercih-listem.png" width="250"> |

## APK ve ekran kaydı

- **APK:** [APK'yı indir (Expo EAS build)](https://expo.dev/accounts/zeynepazap/projects/TercihHollanda/builds/723d9650-e7bc-4b19-8a37-c9ec9322be60)
- **Ekran kaydı (üç ekran):** [Videoyu izle (Google Drive)](https://drive.google.com/file/d/1PZTbWLFv853Pipq3oT9YPmLpsr4rN9sJ/view?usp=sharing)

## Özellikler

- **Liste:** Hollanda üniversiteleri FlatList ile listelenir. Her satırda ad, alan adı (`domains[0]`) ve varsa il (`state-province`) görünür. Veri gelirken "Yükleniyor..." göstergesi döner.
- **Arama:** Üniversite adına göre, büyük/küçük harfe duyarsız arama.
- **Detay:** Ad, ülke (`country`), alan adları (`domains`) ve web siteleri (`web_pages`) gösterilir. Kayıt Detay'a navigasyon parametresiyle gönderilir.
- **Web sitesini aç:** `Linking.openURL(web_pages[0])` ile üniversitenin sitesi tarayıcıda açılır.
- **Paylaş (ek kural 9):** Detaydaki "Paylaş" düğmesi üniversitenin adını, ülkesini ve web sitesini telefonun paylaşım menüsüyle paylaşır (`Share.share`).
- **Tercih listem:** Detaydan "Tercih listeme kaydet / çıkar" yapılır. Kayıtlar sıra numarasıyla (1, 2, 3...) görünür, her satırda "Çıkar" düğmesi vardır, liste boşken bilgi mesajı çıkar.
- **Kalıcı kayıt:** Tercih listesi AsyncStorage'da `tercihListem` anahtarıyla JSON olarak saklanır; uygulama kapatılıp açılınca kayıtlar durur. Kayıtlar `name` alanıyla ayırt edilir.
- **Açık / koyu mod:** Renkler telefonun moduna göre otomatik değişir (`useColorScheme`).

## Kullanılan teknolojiler

- Expo (SDK 58), React Native, JavaScript
- React Navigation: Bottom Tab (Liste, Tercih listem) + Native Stack (Detay)
- FlatList (`keyExtractor` ile, anahtar `name`)
- @react-native-async-storage/async-storage
- @expo/vector-icons (Ionicons)

## Proje yapısı

```
App.js                    Navigasyon (Bottom Tab + Stack)
theme.js                  Açık / koyu mod renkleri
screens/ListScreen.js     Liste ve arama
screens/DetailScreen.js   Detay, Web sitesini aç, Paylaş, Kaydet/Çıkar
screens/SavedScreen.js    Tercih listem
storage/tercihListesi.js  AsyncStorage işlemleri
```

## Kurulum ve çalıştırma

```bash
npm install
npx expo start
```

Telefondaki Expo Go ile QR kodu okutun. Telefon ve bilgisayar aynı ağda değilse `npx expo start --tunnel` kullanılabilir.

