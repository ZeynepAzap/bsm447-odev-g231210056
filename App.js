import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Alt sekmeler: Liste ve Tercih listem
function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListScreen} />
      <Tab.Screen name="Tercih listem" component={SavedScreen} />
    </Tab.Navigator>
  );
}

// Stack: sekmelerin üstünde Detay açılır
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Ana" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}