import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import NameScreen from '../screens/NameScreen';
import FeedScreen from '../screens/FeedScreen';
import ColorScreen from '../screens/ColorScreen';

const Tab = createBottomTabNavigator();

const TABS = {
  Name: ['Ім’я', 'create'],
  Feed: ['Годування', 'restaurant'],
  Color: ['Колір', 'color-palette'],
};

export default function BottomTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const [label, icon] = TABS[route.name];
        return {
          headerShown: false,
          tabBarLabel: label,
          tabBarLabelPosition: 'below-icon',
          tabBarActiveTintColor: '#6C4CF1',
          tabBarInactiveTintColor: '#8A8A8A',
          tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#DDDDDD',
            height: 64 + insets.bottom,
          },
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? icon : `${icon}-outline`} size={size} color={color} />
          ),
        };
      }}
    >
      <Tab.Screen name="Name" component={NameScreen} />
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Color" component={ColorScreen} />
    </Tab.Navigator>
  );
}
