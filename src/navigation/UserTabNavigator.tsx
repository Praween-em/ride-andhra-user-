import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import HomeScreen from '../screens/user/HomeScreen';
import BookingsScreen from '../screens/user/BookingsScreen';
import ProfileNavigator from './ProfileNavigator';
import ServicesScreen from '../screens/user/ServicesScreen';
import { FontAwesome } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const UserTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: "home" | "history" | "user" | "th-large" = "home";

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Bookings') {
            iconName = 'history';
          } else if (route.name === 'Profile') {
            iconName = 'user';
          } else if (route.name === 'Services') {
            iconName = 'th-large';
          }

          return <FontAwesome name={iconName} size={size} color={focused ? '#FF5722' : color} />;
        },
        tabBarLabel: ({ focused, color }) => (
          <Text style={{ color: focused ? '#FF5722' : color, fontSize: 12 }}>
            {route.name}
          </Text>
        ),
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Bookings" component={BookingsScreen} />
      <Tab.Screen name="Services" component={ServicesScreen} />
      <Tab.Screen name="Profile" component={ProfileNavigator} />
    </Tab.Navigator>
  );
};

export default UserTabNavigator;