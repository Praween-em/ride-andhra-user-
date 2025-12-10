
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import UserTabNavigator from './UserTabNavigator';
import SearchScreen from '../screens/user/SearchScreen';
import MapSelectionScreen from '../screens/user/MapSelectionScreen';
import BookingScreen from '../screens/user/BookingScreen';
import BookingDetailsScreen from '../screens/user/BookingDetailsScreen';
import WaitingForDriverScreen from '../screens/user/WaitingForDriverScreen';
import DriverDetailsScreen from '../screens/user/DriverDetailsScreen';
import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import socket from '../api/socket';
import useRideStore from '../store/rideStore';
import useNotificationStore from '../store/notificationStore';
import RideStatusModal from '../components/RideStatusModal';

const Stack = createStackNavigator();

const UserNavigator = () => {
  const { setAlert, updateRideStatus, currentRide } = useRideStore();
  const { addNotification } = useNotificationStore();
  const navigation = useNavigation<any>();

  useEffect(() => {
    // Global socket listeners
    const rideChannel = currentRide?.id ? `ride-${currentRide.id}` : 'ride_update';
    console.log(`Subscribing to channel: ${rideChannel}`);

    socket.on(rideChannel, (data: any) => {
      console.log('Ride update received:', data);
      if (data.status === 'ACCEPTED' || data.type === 'RIDE_ACCEPTED') {
        setAlert({
          type: 'RIDE_ACCEPTED',
          title: 'Ride Confirmed! 🚕',
          message: `Your ride has been accepted by ${data.driver?.name || 'a driver'}.`,
          data: data
        });
        updateRideStatus('ACCEPTED', data.driver);
        // Navigate back to Home (Map) to show the modal overlay
        navigation.navigate('App');
      } else if (data.type === 'DRIVER_ARRIVED') {
        setAlert({
          type: 'DRIVER_ARRIVED',
          title: 'Driver Arrived! 📍',
          message: 'Your driver is at the pickup location.',
          data: data
        });
        updateRideStatus('ARRIVED');
      } else if (data.type === 'RIDE_STARTED') {
        updateRideStatus('STARTED');
      } else if (data.type === 'RIDE_COMPLETED') {
        updateRideStatus('COMPLETED');
      }
    });

    socket.on('notification', (data: any) => {
      addNotification({
        id: Math.random().toString(36).substr(2, 9),
        title: data.title,
        message: data.message,
        icon: data.icon || 'bell',
      });
    });

    return () => {
      socket.off(rideChannel);
      socket.off('notification');
    };
  }, [currentRide?.id, navigation]);

  return (
    <>
      <Stack.Navigator>
        <Stack.Screen name="App" component={UserTabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'Book a Ride' }} />
        <Stack.Screen name="MapSelection" component={MapSelectionScreen} options={{ title: 'Select Locations' }} />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Booking Details' }} />
        <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} options={{ headerShown: false }} />
        <Stack.Screen name="WaitingForDriver" component={WaitingForDriverScreen} options={{ headerShown: false }} />
        <Stack.Screen name="DriverDetails" component={DriverDetailsScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
      <RideStatusModal />
    </>
  );
};

export default UserNavigator;
