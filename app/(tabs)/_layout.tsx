import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Platform } from 'react-native';
import { Colors } from '../../constants/colors';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

interface TabConfig {
  name: string;
  title: string;
  iconOutline: IoniconsName;
  iconFilled: IoniconsName;
}

const TABS: TabConfig[] = [
  {
    name: 'index',
    title: 'Inicio',
    iconOutline: 'home-outline',
    iconFilled: 'home',
  },
  {
    name: 'techniques',
    title: 'Técnicas',
    iconOutline: 'grid-outline',
    iconFilled: 'grid',
  },
  {
    name: 'progress',
    title: 'Progreso',
    iconOutline: 'stats-chart-outline',
    iconFilled: 'stats-chart',
  },
  {
    name: 'profile',
    title: 'Perfil',
    iconOutline: 'person-outline',
    iconFilled: 'person',
  },
];

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.teal,
        tabBarInactiveTintColor: Colors.textTertiary,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? tab.iconFilled : tab.iconOutline}
                size={size}
                color={color}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.tabBar,
    borderTopColor: Colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    position: 'absolute',
    elevation: 0,
    height: Platform.OS === 'ios' ? 88 : 64,
    paddingBottom: Platform.OS === 'ios' ? 28 : 8,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
});
