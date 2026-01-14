import * as Location from 'expo-location';
import { Alert, Linking } from 'react-native';

export const useLocationPermission = () => {
    const requestLocationPermission = async () => {
        try {
            // First check if location services are enabled
            const enabled = await Location.hasServicesEnabledAsync();
            if (!enabled) {
                Alert.alert(
                    'Location Services Disabled',
                    'Please enable location services to use this app.',
                    [{ text: 'OK' }]
                );
                return false;
            }

            // Check current permission status
            const { status: existingStatus } = await Location.getForegroundPermissionsAsync();

            if (existingStatus === 'granted') {
                return true;
            }

            // Only request if not already granted or denied (or if user resets permissions)
            // Note: expo-location's requestForegroundPermissionsAsync handles the "don't ask again" logic internally on Android
            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert(
                    'Permission Required',
                    'This app needs location access to help you find and book rides. Please enable it in your device settings.',
                    [
                        { text: 'Cancel', style: 'cancel' },
                        { text: 'Open Settings', onPress: () => Linking.openSettings() }
                    ]
                );
                return false;
            }

            return true;
        } catch (error) {
            console.error('Error requesting location permission:', error);
            return false;
        }
    };

    const checkPermissionStatus = async () => {
        const { status } = await Location.getForegroundPermissionsAsync();
        return status === 'granted';
    };

    return { requestLocationPermission, checkPermissionStatus };
};
