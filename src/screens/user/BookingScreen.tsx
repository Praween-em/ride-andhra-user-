import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import { GOOGLE_MAPS_API_KEY } from '../../config/constants';
import { rideAPI } from '../../api/rideAPI';

interface VehicleOption {
  vehicle: string;
  cost: number;
  estimatedTime: number;
}

const BookingScreen = ({ navigation, route }: any) => {
  const { pickup, dropoff } = route.params;
  console.log('Pickup:', pickup);
  console.log('Dropoff:', dropoff);
  const [distance, setDistance] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [selectedVehicle, setSelectedVehicle] = React.useState('Bike');

  const [vehicleOptions, setVehicleOptions] = React.useState<VehicleOption[]>([]);
  const [cheapestOption, setCheapestOption] = React.useState<VehicleOption | null>(null);

  const vehicleEmojis = {
    Cab: '🚗',
    Bike: '🏍️',
    Auto: '🛺',
    'Bike-lite': '🛵',
    parcel: '📦',
  };

  // Placeholder for rider's distance from booker (e.g., 3-5km radius)
  const riderDistance = 4; // km
  const averageRiderSpeed = 50; // km/h

  React.useEffect(() => {
    if (distance > 0 && duration > 0) {
      const vehicleTypes = ['Cab', 'Bike', 'Auto', 'Bike-lite'];
      const getVehicleOptions = async () => {
        const options = await Promise.all(
          vehicleTypes.map(async (vehicle) => {
            try {
              const fareData = await rideAPI.getFare(distance * 1000, duration * 60, vehicle);
              let estimatedTime = (riderDistance / averageRiderSpeed) * 60; // in minutes
              if (vehicle === 'Cab' || vehicle === 'Taxi' || vehicle === 'Auto') {
                estimatedTime += 4;
              }
              return { vehicle, cost: fareData.fare, estimatedTime };
            } catch (error) {
              console.error(`Error fetching fare for ${vehicle}:`, error);
              return null;
            }
          })
        );
        const validOptions = options.filter(option => option !== null) as VehicleOption[];
        setVehicleOptions(validOptions);
        if (validOptions.length > 0) {
          const cheapest = validOptions.reduce((prev, current) =>
            prev.cost < current.cost ? prev : current
          );
          setCheapestOption(cheapest);
        } else {
          setCheapestOption(null);
        }
      };
      getVehicleOptions();
    }
  }, [distance, duration]);

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: pickup.lat,
          longitude: pickup.lng,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker coordinate={{ latitude: pickup.lat, longitude: pickup.lng }} title="Pick-up" />
        <Marker coordinate={{ latitude: dropoff.lat, longitude: dropoff.lng }} title="Drop-off" />
        <MapViewDirections
          origin={{ latitude: pickup.lat, longitude: pickup.lng }}
          destination={{ latitude: dropoff.lat, longitude: dropoff.lng }}
          apikey={GOOGLE_MAPS_API_KEY}
          strokeWidth={3}
          strokeColor="hotpink"
          onReady={(result) => {
            setDistance(result.distance);
            setDuration(result.duration);
          }}
        />
      </MapView>
      <View style={styles.detailsContainer}>
        <Text style={styles.distanceText}>Distance: {distance.toFixed(2)} km</Text>
        <ScrollView>
          {vehicleOptions.map((option) => (
            <TouchableOpacity
              key={option.vehicle}
              style={[
                styles.vehicleContainer,
                selectedVehicle === option.vehicle && styles.selectedVehicleContainer,
                cheapestOption && option.vehicle === cheapestOption.vehicle && styles.cheapestVehicleContainer,
              ]}
              onPress={() => setSelectedVehicle(option.vehicle)}
            >
              <View style={styles.vehicleInfo}>
                <Text style={styles.vehicleEmoji}>{vehicleEmojis[option.vehicle as keyof typeof vehicleEmojis]}</Text>
                <View>
                  <Text style={styles.vehicleName}>{option.vehicle}</Text>
                  <Text style={styles.arrivalTime}>Rider arrives in {option.estimatedTime.toFixed(0)} min</Text>
                </View>
              </View>
              <Text style={styles.costText}>₹{option.cost.toFixed(2)}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TouchableOpacity style={styles.button} onPress={async () => {
          try {
            const rideData: any = {};
            rideData.pickup_latitude = pickup.lat;
            rideData.pickup_longitude = pickup.lng;
            rideData.pickup_address = pickup.address;
            rideData.dropoff_latitude = dropoff.lat;
            rideData.dropoff_longitude = dropoff.lng;
            rideData.dropoff_address = dropoff.address;
            rideData.fare = vehicleOptions.find(v => v.vehicle === selectedVehicle)?.cost;
            rideData.distance = distance;
            rideData.duration = Math.round(duration);
            rideData.vehicle_type = selectedVehicle;

            console.log('Sending ride data:', rideData);
            const newRide = await rideAPI.createRide(rideData);
            navigation.navigate('WaitingForDriver', { ride: newRide });
          } catch (error) {
            console.error('Failed to create ride:', error);
          }
        }}>
          <Text style={styles.buttonText}>Book Now</Text>
        </TouchableOpacity>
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
  detailsContainer: {
    flex: 1,
    padding: 16,
  },
  distanceText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  vehicleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  selectedVehicleContainer: {
    borderColor: '#FF5722',
    borderWidth: 2,
  },
  cheapestVehicleContainer: {
    backgroundColor: '#FFF3E0', // Light orange background
  },
  vehicleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleEmoji: {
    fontSize: 30,
    marginRight: 10,
  },
  vehicleName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  arrivalTime: {
    fontSize: 12,
    color: '#666',
  },
  costText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#FF5722',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BookingScreen;