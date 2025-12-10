import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {jwtDecode} from 'jwt-decode';
import { AuthStackParamList } from './AuthStackParamList';
import useUserStore from '../store/userStore';
import UserNavigator from './UserNavigator';
import LoadingScreen from '../screens/LoadingScreen';
import SplashScreen from '../screens/SplashScreen';
import EnterNameScreen from '../screens/auth/EnterNameScreen';
import LoginScreen from '../screens/auth/LoginScreen';

const AuthStack = createStackNavigator<AuthStackParamList>();

const AuthStackNavigator = () => {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
    </AuthStack.Navigator>
  );
};

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { user, setUser } = useUserStore();
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem('accessToken');
        if (token) {
          const decoded: any = jwtDecode(token);
          setUser({
            id: decoded.id,
            name: decoded.name,
            phoneNumber: decoded.phoneNumber,
            role: decoded.role,
            accessToken: token,
          });
        }
      } catch (error) {
        console.error('Failed to fetch token from storage', error);
      } finally {
        setIsAuthenticating(false);
      }
    };

    checkToken();
  }, [setUser]);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticating ? (
          <Stack.Screen name="Loading" component={LoadingScreen} />
        ) : user && user.accessToken ? (
          user.name ? (
            <Stack.Screen name="UserNavigator" component={UserNavigator} />
          ) : (
            <Stack.Screen name="EnterName" component={EnterNameScreen} />
          )
        ) : (
          <Stack.Screen name="AuthStack" component={AuthStackNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
