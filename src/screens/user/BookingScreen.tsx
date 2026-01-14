import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import MapViewDirections from 'react-native-maps-directions';
import { GOOGLE_MAPS_API_KEY } from '../../config/constants';
import { rideAPI } from '../../api/rideAPI';
import useRideStore from '../../store/rideStore';

interface VehicleOption {
  vehicle: string;
  cost: number;
  estimatedTime: number;
}

const BookingScreen = ({ navigation, route }: any) => {
  const { pickup, dropoff } = route.params;
  const { setRide } = useRideStore();
  console.log('Pickup:', pickup);
  console.log('Dropoff:', dropoff);
  const [distance, setDistance] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [selectedVehicle, setSelectedVehicle] = React.useState('Auto');

  const [vehicleOptions, setVehicleOptions] = React.useState<VehicleOption[]>([]);
  const [cheapestOption, setCheapestOption] = React.useState<VehicleOption | null>(null);

  const getVehicleImage = (vehicle: string) => {
    const type = vehicle.toLowerCase();
    if (type.includes('cab') || type.includes('car')) return require('../../../assets/cab_icon.png');
    if (type.includes('bike-lite') || type.includes('bike_lite')) return require('../../../assets/bike_lite_icon.png');
    if (type.includes('bike')) return require('../../../assets/bike_icon.png');
    if (type.includes('auto')) return require('../../../assets/auto_icon.png');
    if (type.includes('parcel')) return require('../../../assets/parcel_icon.png');
    return require('../../../assets/cab_icon.png');
  };

  // Placeholder for rider's distance from booker (e.g., 3-5km radius)
  const riderDistance = 4; // km
  const averageRiderSpeed = 50; // km/h

  React.useEffect(() => {
    if (distance > 0 && duration > 0) {
      const getVehicleOptions = async () => {
        try {
          // Call the fare-estimate endpoint once to get all vehicle fares
          const fareEstimates = await rideAPI.getFare(distance * 1000, duration * 60);

          // Define the desired order
          const vehicleOrder = ['auto', 'bike', 'bike_lite', 'cab', 'parcel'];

          // Map and Filter the response
          const options: VehicleOption[] = fareEstimates
            .filter((estimate: any) => vehicleOrder.includes(estimate.vehicleType.toLowerCase()))
            .map((estimate: any) => {
              let estimatedTime = (riderDistance / averageRiderSpeed) * 60; // in minutes
              const vehicleType = estimate.vehicleType.toLowerCase();

              // Add extra time for certain vehicle types
              if (vehicleType === 'cab' || vehicleType === 'car' || vehicleType === 'auto') {
                estimatedTime += 4;
              }

              // Normalize vehicle type for display
              // 'bike_lite' -> 'Bike-lite', 'auto' -> 'Auto', etc.
              const displayVehicle = vehicleType === 'bike_lite' ? 'Bike-lite' :
                vehicleType.charAt(0).toUpperCase() + vehicleType.slice(1);

              return {
                vehicle: displayVehicle,
                cost: estimate.fare || 0,
                estimatedTime: estimatedTime
              };
            })
            .sort((a: VehicleOption, b: VehicleOption) => {
              const orderA = vehicleOrder.indexOf(a.vehicle.toLowerCase().replace('-', '_'));
              const orderB = vehicleOrder.indexOf(b.vehicle.toLowerCase().replace('-', '_'));
              return orderA - orderB;
            });

          setVehicleOptions(options);

          if (options.length > 0) {
            const cheapest = options.reduce((prev, current) =>
              prev.cost < current.cost ? prev : current
            );
            setCheapestOption(cheapest);
          } else {
            setCheapestOption(null);
          }
        } catch (error) {
          console.error('Error fetching fare estimates:', error);
          setVehicleOptions([]);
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
        <Text style={styles.distanceText}>Distance: {distance ? distance.toFixed(2) : '0.00'} km</Text>
        <ScrollView>
          {vehicleOptions.map((option) => (
            <TouchableOpacity
              key={option.vehicle}
              style={[
                styles.vehicleContainer,
                selectedVehicle === option.vehicle && styles.selectedVehicleContainer,
                cheapestOption && option.vehicle === cheapestOption.vehicle && !(selectedVehicle === option.vehicle) && styles.cheapestVehicleContainer,
              ]}
              onPress={() => setSelectedVehicle(option.vehicle)}
              activeOpacity={0.7}
            >
              <View style={styles.vehicleInfo}>
                <Image source={getVehicleImage(option.vehicle)} style={{ width: 40, height: 40, marginRight: 10 }} resizeMode="contain" />
                <View>
                  <Text style={styles.vehicleName}>{option.vehicle}</Text>
                  <Text style={styles.arrivalTime}>Rider arrives in {option.estimatedTime ? option.estimatedTime.toFixed(0) : '0'} min</Text>
                </View>
              </View>
              <Text style={styles.costText}>₹{option.cost ? option.cost.toFixed(2) : '0.00'}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TouchableOpacity style={styles.button} onPress={async () => {
          try {
            const rideData: any = {};
            // Use camelCase field names to match backend DTO
            rideData.pickupLatitude = pickup.lat;
            rideData.pickupLongitude = pickup.lng;
            rideData.pickupLocation = pickup.address;
            rideData.dropoffLatitude = dropoff.lat;
            rideData.dropoffLongitude = dropoff.lng;
            rideData.dropoffLocation = dropoff.address;
            rideData.fare = vehicleOptions.find(v => v.vehicle === selectedVehicle)?.cost;
            rideData.distance = distance;
            rideData.duration = Math.round(duration);
            rideData.vehicleType = selectedVehicle.toLowerCase().replace('-', '_');

            console.log('Sending ride data:', rideData);
            const newRide = await rideAPI.createRide(rideData);

            // Update global store so UserNavigator can subscribe to the correct channel
            setRide({
              id: newRide.id,
              pickup_address: newRide.pickupLocation || pickup.address,
              dropoff_address: newRide.dropoffLocation || dropoff.address,
              estimated_fare: newRide.fare || rideData.fare,
              status: 'SEARCHING'
            });

            navigation.navigate('WaitingForDriver', { ride: newRide });
          } catch (error) {
            console.error('Failed to create ride:', error);
          }
        }}>
          <Text style={styles.buttonText}>Send Ride Request</Text>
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
    backgroundColor: '#FFE5E0', // Very light orange/active color
    borderColor: '#FF5722',
    borderWidth: 1,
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