import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated, Image } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import useRideStore from '../store/rideStore';
import useUserStore from '../store/userStore';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const RideStatusModal = () => {
    const { activeAlert, setAlert, currentRide } = useRideStore();
    const { user } = useUserStore();
    const slideAnim = useRef(new Animated.Value(height)).current;
    const navigation = useNavigation<any>();

    const getVehicleEmoji = (type: string) => {
        switch (type?.toLowerCase()) {
            case 'auto': return '🛺';
            case 'bike': return '🏍️';
            case 'cab': return '🚘';
            case 'bike-lite': return '🛵';
            case 'parcel': return '📦';
            default: return '🚗';
        }
    };

    useEffect(() => {
        if (activeAlert) {
            // Slide up
            Animated.spring(slideAnim, {
                toValue: 0,
                useNativeDriver: true,
                damping: 15,
            }).start();
        } else {
            // Slide down
            Animated.timing(slideAnim, {
                toValue: height,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [activeAlert]);

    const handleClose = () => {
        setAlert(null);
    };

    const handleAction = () => {
        if (activeAlert?.type === 'RIDE_ACCEPTED' || activeAlert?.type === 'DRIVER_ARRIVED') {
            navigation.navigate('UserNavigator', {
                screen: 'DriverDetails',
                params: { ride: currentRide },
            });
        }
        handleClose();
    };

    if (!activeAlert) return null;

    return (
        <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>{activeAlert.title}</Text>
                    <TouchableOpacity onPress={handleClose}>
                        <FontAwesome name="close" size={24} color="#6b7280" />
                    </TouchableOpacity>
                </View>

                <View style={styles.body}>
                    <View style={styles.iconContainer}>
                        <Text style={{ fontSize: 40 }}>
                            {getVehicleEmoji(currentRide?.driver?.vehicle_model?.split(' ')[0] || 'cab')}
                        </Text>
                    </View>
                    <Text style={styles.message}>{activeAlert.message}</Text>

                    {user?.rider_pin && (
                        <View style={styles.pinContainer}>
                            <Text style={styles.pinLabel}>Rider PIN</Text>
                            <Text style={styles.pinValue}>{user.rider_pin}</Text>
                        </View>
                    )}

                    {currentRide?.driver && (
                        <View style={styles.driverInfo}>
                            <Text style={styles.driverName}>{currentRide.driver.name}</Text>
                            <Text style={styles.vehicleInfo}>
                                {currentRide.driver.vehicle_model} • {currentRide.driver.vehicle_number}
                            </Text>
                        </View>
                    )}

                    <View style={styles.addressContainer}>
                        <View style={styles.addressRow}>
                            <FontAwesome name="circle" size={12} color="#22c55e" style={styles.addressIcon} />
                            <Text style={styles.addressText} numberOfLines={1}>{currentRide?.pickup_address}</Text>
                        </View>
                        <View style={styles.verticalLine} />
                        <View style={styles.addressRow}>
                            <FontAwesome name="map-marker" size={12} color="#ef4444" style={styles.addressIcon} />
                            <Text style={styles.addressText} numberOfLines={1}>{currentRide?.dropoff_address}</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.actionButton} onPress={handleAction}>
                    <Text style={styles.actionButtonText}>Track Ride</Text>
                </TouchableOpacity>
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: height * 0.5, // Half screen
        backgroundColor: 'white',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 10,
        zIndex: 1000,
    },
    content: {
        flex: 1,
        padding: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    body: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#fff7ed',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    message: {
        fontSize: 16,
        color: '#4b5563',
        textAlign: 'center',
        marginBottom: 24,
    },
    driverInfo: {
        alignItems: 'center',
        backgroundColor: '#f9fafb',
        padding: 16,
        borderRadius: 12,
        width: '100%',
    },
    pinContainer: {
        alignItems: 'center',
        marginBottom: 16,
        backgroundColor: '#e0f2fe',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    pinLabel: {
        fontSize: 12,
        color: '#0369a1',
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    pinValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0ea5e9',
        letterSpacing: 4,
    },
    driverName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    vehicleInfo: {
        fontSize: 14,
        color: '#6b7280',
        marginTop: 4,
    },
    actionButton: {
        backgroundColor: '#FF5722',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 24,
    },
    actionButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    addressContainer: {
        width: '100%',
        marginTop: 16,
        paddingHorizontal: 8,
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    addressIcon: {
        width: 20,
        textAlign: 'center',
        marginRight: 8,
    },
    addressText: {
        fontSize: 14,
        color: '#4b5563',
        flex: 1,
    },
    verticalLine: {
        width: 1,
        height: 12,
        backgroundColor: '#d1d5db',
        marginLeft: 9.5, // Center with icon
        marginBottom: 4,
    },
});

export default RideStatusModal;
