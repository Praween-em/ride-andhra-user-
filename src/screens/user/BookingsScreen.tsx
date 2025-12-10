import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { rideAPI } from '../../api/rideAPI';
import { FontAwesome } from '@expo/vector-icons';

const BookingCard = ({ item, navigation }: any) => {
  const getVehicleImage = (vehicleType: string) => {
    if (vehicleType?.toLowerCase().includes('car')) {
      return require('../../../assets/Ride.png'); // Replace with actual car image
    }
    if (vehicleType?.toLowerCase().includes('bike')) {
      return require('../../../assets/Ride (1).png'); // Replace with actual bike image
    }
    return require('../../../assets/Ride.png'); // default image
  };

  return (
    <TouchableOpacity onPress={() => navigation.navigate('BookingDetails', { rideId: item.id })}>
      <View style={styles.bookingCard}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.rideType}>{item.driver?.vehicle_type} Ride</Text>
            <Text style={styles.rideDate}>{
              new Date(item.created_at).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) + ' • ' + 
              new Date(item.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
            }</Text>
          </View>
          <View style={styles.rideStatusContainer}>
            <Image source={getVehicleImage(item.driver?.vehicle_type)} style={styles.vehicleImage} />
            <Text style={[styles.statusBadge, 
              item.status === 'completed' ? styles.completedStatus :
              item.status === 'cancelled' ? styles.cancelledStatus :
              item.status === 'in_progress' ? styles.inProgressStatus :
              item.status === 'accepted' ? styles.acceptedStatus :
              styles.pendingStatus
            ]}>
              {item.status}
            </Text>
          </View>
        </View>

        <View style={styles.routeContainer}>
          <View style={styles.locationPinContainer}>
            <View style={styles.startPin} />
            <View style={styles.dottedLine} />
            <View style={styles.endPin} />
          </View>
          <View style={styles.addressContainer}>
            <Text style={styles.address} numberOfLines={1}>{item.pickup_address}</Text>
            <Text style={styles.address} numberOfLines={1}>{item.dropoff_address}</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.rideFare}>₹{item.estimated_fare}</Text>
          <TouchableOpacity style={styles.reportButton}>
            <FontAwesome name="flag" size={16} color="#ef4444" />
            <Text style={styles.reportButtonText}>Report</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const BookingsScreen = ({ navigation }: any) => {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const myBookings = await rideAPI.getMyBookings();
      console.log('Fetched bookings:', myBookings);
      setBookings(myBookings);
    };

    fetchBookings();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Rides</Text>
      </View>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookingCard item={item} navigation={navigation} />}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    fontSize: 24,
    fontWeight: 'bold',
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 16,
  },
  bookingCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  rideType: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  rideDate: {
    color: '#6b7280',
    fontSize: 12,
    marginVertical: 4,
  },
  rideStatusContainer: {
    alignItems: 'center',
  },
  vehicleImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  statusBadge: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
    textTransform: 'capitalize',
  },
  completedStatus: {
    backgroundColor: '#dcfce7',
    color: '#166534',
  },
  cancelledStatus: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
  },
  inProgressStatus: {
    backgroundColor: '#cce7f1',
    color: '#0e5a85',
  },
  acceptedStatus: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
  },
  pendingStatus: {
    backgroundColor: '#fef9c3',
    color: '#854d0e',
  },
  routeContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 16,
  },
  locationPinContainer: {
    alignItems: 'center',
    marginRight: 12,
  },
  startPin: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10b981',
  },
  dottedLine: {
    width: 1,
    height: 20,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#9ca3af',
    marginVertical: 2,
  },
  endPin: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ef4444',
  },
  addressContainer: {
    flex: 1,
  },
  address: {
    fontSize: 14,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 16,
    marginTop: 16,
  },
  rideFare: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  reportButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reportButtonText: {
    marginLeft: 8,
    color: '#ef4444',
    fontWeight: '600',
  },
});

export default BookingsScreen;