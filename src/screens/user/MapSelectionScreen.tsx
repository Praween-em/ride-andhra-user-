
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Button, Alert } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';

const MapSelectionScreen = ({ route, navigation }: any) => {
  const { pickup: initialPickup, dropoff: initialDropoff } = route.params;
  const [pickup, setPickup] = useState(initialPickup?.details?.geometry?.location);
  const [dropoff, setDropoff] = useState(initialDropoff?.details?.geometry?.location);
  const [currentLocation, setCurrentLocation] = useState<Location.LocationObject | null>(null);
  const [region, setRegion] = useState({
    latitude: 17.3850,
    longitude: 78.4867,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      console.log('Location permission status:', status);
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setCurrentLocation(location);
      console.log('Current location fetched:', location);

      if (location) {
        setRegion({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      }
    })();
  }, []);

  console.log('Pickup:', pickup);
  console.log('Dropoff:', dropoff);
  console.log('CurrentLocation state:', currentLocation);

  const handleMapPress = (event: any) => {
    const { coordinate } = event.nativeEvent;
    const newLocation = { lat: coordinate.latitude, lng: coordinate.longitude };
    if (!pickup) {
      setPickup(newLocation);
      setRegion({
        ...region,
        latitude: newLocation.lat,
        longitude: newLocation.lng,
      });
    } else if (!dropoff) {
      setDropoff(newLocation);
      setRegion({
        ...region,
        latitude: newLocation.lat,
        longitude: newLocation.lng,
      });
    }
  };

  const handleConfirm = () => {
    if (pickup && dropoff) {
      navigation.navigate('Booking', { pickup, dropoff });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        onPress={handleMapPress}
        region={region}
      >
        {pickup && (
          <Marker
            coordinate={{ latitude: pickup.lat, longitude: pickup.lng }}
            title="Pick-up"
            draggable
            onDragEnd={(e) => setPickup({ lat: e.nativeEvent.coordinate.latitude, lng: e.nativeEvent.coordinate.longitude })}
            pinColor="green"
          />
        )}
        {dropoff && (
          <Marker
            coordinate={{ latitude: dropoff.lat, longitude: dropoff.lng }}
            title="Drop-off"
            draggable
            onDragEnd={(e) => setDropoff({ lat: e.nativeEvent.coordinate.latitude, lng: e.nativeEvent.coordinate.longitude })}
            pinColor="red"
          />
        )}
      </MapView>
      <View style={styles.buttonContainer}>
        <Button title="Confirm Locations" onPress={handleConfirm} disabled={!pickup || !dropoff} />
      </View>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  map: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    right: 16,
  },
});

export default MapSelectionScreen;
