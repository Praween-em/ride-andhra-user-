import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Box, Text, Button, Heading, VStack, Spinner, Card, HStack } from 'native-base';
import LottieView from 'lottie-react-native';
import socket from '../../api/socket';
import { rideAPI } from '../../api/rideAPI';
import useRideStore from '../../store/rideStore';
import useUserStore from '../../store/userStore';

const WaitingForDriverScreen = ({ route, navigation }: any) => {
  const { ride } = route.params;
  const rideId = ride?.id;
  const { currentRide, activeAlert } = useRideStore();

  // Use store status if available, otherwise default
  const displayStatus = currentRide?.status === 'ACCEPTED'
    ? 'Driver found! En route to your location.'
    : 'Searching for a nearby driver...';

  useEffect(() => {
    // Clean up or handle specific waiting logic if needed
    // The global UserNavigator handles the 'RIDE_ACCEPTED' event and navigation
  }, [ride.id]);

  const handleCancelRide = async () => {
    try {
      await rideAPI.cancelRide(rideId);
      navigation.goBack();
    } catch (error) {
      console.error('Failed to cancel ride:', error);
    }
  };

  return (
    <Box flex={1} bg="coolGray.100" p={4} justifyContent="center">
      <Card bg="white" rounded="lg" p={6}>
        <VStack space={6} alignItems="center">
          <Heading size="lg" textAlign="center">
            Waiting for Driver
          </Heading>

          <LottieView
            source={require('../../../assets/delivery motorbike.json')}
            autoPlay
            loop
            style={styles.lottie}
          />

          <HStack space={3} alignItems="center">
            <Spinner accessibilityLabel="Searching for driver" />
            <Text fontSize="md" color="coolGray.600">
              {displayStatus}
            </Text>
          </HStack>

          {ride && (
            <VStack space={3} w="100%" mt={4}>
              <Box>
                <Text fontSize="sm" color="coolGray.500">From</Text>
                <Text fontSize="md" fontWeight="bold">{ride.pickup_address}</Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="coolGray.500">To</Text>
                <Text fontSize="md" fontWeight="bold">{ride.dropoff_address}</Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="coolGray.500">Estimated Fare</Text>
                <Text fontSize="md" fontWeight="bold">₹{ride.estimated_fare}</Text>
              </Box>
            </VStack>
          )}

          <Button
            onPress={handleCancelRide}
            colorScheme="danger"
            w="100%"
            mt={4}
            size="lg"
          >
            Cancel Ride
          </Button>


        </VStack>
      </Card>
    </Box>
  );
};

const styles = StyleSheet.create({
  lottie: {
    width: 200,
    height: 200,
  },
});

export default WaitingForDriverScreen;