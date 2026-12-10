import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme, View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';
import { useColors } from './theme';

const Tab = createBottomTabNavigator();

// Liste ekranının başlığı: solda uygulama ikonu, yanında yazı
function ListeBasligi() {
  const colors = useColors();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Image
        source={require('./assets/icon.png')}
        style={{ width: 28, height: 28, borderRadius: 7, marginRight: 8 }}
      />
      <Text style={{ color: colors.headerText, fontSize: 18, fontWeight: '600' }}>
        Tercih Hollanda
      </Text>
    </View>
  );
}
const Stack = createNativeStackNavigator();

// Alt sekmeler: Liste ve Tercih listem
function Tabs() {
  const colors = useColors(); // açık/koyu moda göre renkler

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: colors.headerText, // başlık yazısının rengi
        tabBarStyle: { backgroundColor: colors.header },
        tabBarActiveTintColor: colors.accent, // seçili sekme sarı
        tabBarInactiveTintColor: colors.textLight, // diğer sekme gri
        // Her sekmeye kendi ikonu: seçiliyken dolu
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Liste') {
            iconName = focused ? 'school' : 'school-outline';
          } else {
            iconName = focused ? 'heart' : 'heart-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Liste" component={ListScreen} options={{ title: 'Tercih Hollanda', headerTitle: () => <ListeBasligi />, tabBarLabel: 'Liste' }} />
      <Tab.Screen name="Tercih listem" component={SavedScreen} />
    </Tab.Navigator>
  );
}

// Stack: sekmelerin üstünde Detay açılır
export default function App() {
  const scheme = useColorScheme(); // telefon 'dark' mı 'light' mı
  const colors = useColors();

  return (
    // React Navigation'ın hazır açık/koyu temasını telefonun moduna göre seçiyoruz
    <NavigationContainer theme={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.header },
          headerTintColor: colors.headerText, // başlık yazısı ve geri ok
        }}
      >
        <Stack.Screen name="Ana" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
