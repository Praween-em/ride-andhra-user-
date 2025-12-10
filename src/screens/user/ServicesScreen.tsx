
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const services = [
  { emoji: '🛺', name: 'Auto' },
  { emoji: '🏍️', name: 'Bike' },
  { emoji: '🚘', name: 'Cab' },
  { emoji: '🛵', name: 'Bike-lite' },
  { emoji: '📦', name: 'Parcel' },
];

const handleServicePress = (serviceName: string) => {
  console.log(`Navigating to ${serviceName} service screen`);
  // Navigation logic would go here
}

const ServicesScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Our Services</Text>
      <View style={styles.servicesContainer}>
        {services.map((service, index) => (
          <TouchableOpacity key={index} style={styles.serviceButton} onPress={() => handleServicePress(service.name)}>
            <Text style={styles.emoji}>{service.emoji}</Text>
            <Text style={styles.serviceText}>{service.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    marginTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333',
  },
  servicesContainer: {
    paddingHorizontal: 20,
  },
  serviceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emoji: {
    fontSize: 30,
    marginRight: 20,
  },
  serviceText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});

export default ServicesScreen;
