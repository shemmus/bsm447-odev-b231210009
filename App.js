import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';

import ListeEkrani from './src/ListeEkrani';
import DetayEkrani from './src/DetayEkrani';
import KaydedilenlerEkrani from './src/KaydedilenlerEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListeEkrani} options={{ title: 'Kişi Rehberi' }} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>
  );
}

// Stack: sekmelerin üstüne Detay ekranı açılır
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetayEkrani} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
