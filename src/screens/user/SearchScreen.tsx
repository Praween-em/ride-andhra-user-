import React, { useState, useRef } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { GOOGLE_MAPS_API_KEY } from '../../config/constants';

interface Location {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

const SearchScreen = ({ navigation }: any) => {
  const [pickup, setPickup] = useState<Location | null>(null);
  const [dropoff, setDropoff] = useState<Location | null>(null);
  const [pickupQuery, setPickupQuery] = useState('');
  const [dropoffQuery, setDropoffQuery] = useState('');
  const [pickupSuggestions, setPickupSuggestions] = useState<any[]>([]);
  const [dropoffSuggestions, setDropoffSuggestions] = useState<any[]>([]);
  const [focusedInput, setFocusedInput] = useState<'pickup' | 'dropoff' | null>(null);

  const searchPlaces = async (query: string, type: 'pickup' | 'dropoff') => {
    if (query.length < 3) {
      if (type === 'pickup') setPickupSuggestions([]);
      else setDropoffSuggestions([]);
      return;
    }

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(query)}&key=${GOOGLE_MAPS_API_KEY}&components=country:in`
      );
      const data = await response.json();
      
      if (data.predictions) {
        if (type === 'pickup') {
          setPickupSuggestions(data.predictions);
        } else {
          setDropoffSuggestions(data.predictions);
        }
      }
    } catch (error) {
      console.error('Places API error:', error);
    }
  };

  const getPlaceDetails = async (placeId: string, type: 'pickup' | 'dropoff') => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_MAPS_API_KEY}`
      );
      const data = await response.json();
      
      if (data.result) {
        const location: Location = {
          name: data.result.name,
          address: data.result.formatted_address,
          latitude: data.result.geometry.location.lat,
          longitude: data.result.geometry.location.lng,
        };

        if (type === 'pickup') {
          setPickup(location);
          setPickupQuery(data.result.formatted_address);
          setPickupSuggestions([]);
        } else {
          setDropoff(location);
          setDropoffQuery(data.result.formatted_address);
          setDropoffSuggestions([]);
        }
      }
    } catch (error) {
      console.error('Place details error:', error);
    }
  };

  const handleSuggestionPress = (suggestion: any, type: 'pickup' | 'dropoff') => {
    getPlaceDetails(suggestion.place_id, type);
  };

  const renderSuggestions = (suggestions: any[], type: 'pickup' | 'dropoff') => {
    if (suggestions.length === 0 || focusedInput !== type) return null;

    return (
      <View style={styles.suggestionsContainer}>
        <ScrollView 
          style={styles.suggestionsList}
          keyboardShouldPersistTaps="handled"
        >
          {suggestions.map((suggestion, index) => (
            <TouchableOpacity
              key={suggestion.place_id}
              style={[
                styles.suggestionItem,
                index === suggestions.length - 1 && styles.lastSuggestionItem
              ]}
              onPress={() => handleSuggestionPress(suggestion, type)}
            >
              <Feather name="map-pin" size={16} color="#666" style={styles.suggestionIcon} />
              <View style={styles.suggestionText}>
                <Text style={styles.suggestionMainText}>{suggestion.structured_formatting.main_text}</Text>
                <Text style={styles.suggestionSecondaryText}>
                  {suggestion.structured_formatting.secondary_text}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        
        <Text style={styles.headerTitle}>Where are you going?</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.inputWrapper}>
          <View style={styles.locationPinContainer}>
            <View style={styles.startPin} />
            <View style={styles.dottedLine} />
            <View style={styles.endPin} />
          </View>
          <View style={styles.textInputContainer}>
            <TextInput
              style={styles.textInput}
              placeholder="Pick-up location"
              placeholderTextColor="#9ca3af"
              value={pickupQuery}
              onChangeText={(text) => {
                setPickupQuery(text);
                searchPlaces(text, 'pickup');
              }}
              onFocus={() => setFocusedInput('pickup')}
              onBlur={() => setTimeout(() => setFocusedInput(null), 200)}
            />
            {renderSuggestions(pickupSuggestions, 'pickup')}
            <View style={styles.separator} />
            <TextInput
              style={styles.textInput}
              placeholder="Drop-off location"
              placeholderTextColor="#9ca3af"
              value={dropoffQuery}
              onChangeText={(text) => {
                setDropoffQuery(text);
                searchPlaces(text, 'dropoff');
              }}
              onFocus={() => setFocusedInput('dropoff')}
              onBlur={() => setTimeout(() => setFocusedInput(null), 200)}
            />
            {renderSuggestions(dropoffSuggestions, 'dropoff')}
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.mapButton}
        onPress={() => {
          navigation.navigate('MapSelection', { pickup, dropoff });
        }}
      >
        <Feather name="map" size={16} color="#1e40af" />
        <Text style={styles.mapButtonText}>Select on map</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.button,
            (!pickup || !dropoff) && styles.buttonDisabled
          ]}
          onPress={() => {
            if (pickup && dropoff) {
              navigation.navigate('Booking', { 
                pickup: { lat: pickup.latitude, lng: pickup.longitude, address: pickup.address }, 
                dropoff: { lat: dropoff.latitude, lng: dropoff.longitude, address: dropoff.address } 
              });
            }
          }}
          disabled={!pickup || !dropoff}
        >
          <Text style={styles.buttonText}>Book Ride</Text>
        </TouchableOpacity>
      </View>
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
  },
  backButton: {
    fontSize: 24,
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    margin: 16,
    padding: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
  },
  locationPinContainer: {
    alignItems: 'center',
    marginRight: 12,
    paddingTop: 12,
  },
  startPin: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10b981',
  },
  dottedLine: {
    width: 1,
    height: 40,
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
  textInputContainer: {
    flex: 1,
  },
  textInput: {
    fontSize: 16,
    paddingVertical: 12,
  },
  separator: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 8,
  },
  suggestionsContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    maxHeight: 200,
    zIndex: 1000,
  },
  suggestionsList: {
    flex: 1,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  lastSuggestionItem: {
    borderBottomWidth: 0,
  },
  suggestionIcon: {
    marginRight: 10,
  },
  suggestionText: {
    flex: 1,
  },
  suggestionMainText: {
    fontSize: 14,
    fontWeight: '500',
  },
  suggestionSecondaryText: {
    fontSize: 12,
    color: '#6b7280',
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
  },
  mapButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#1e40af',
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 16,
  },
  button: {
    backgroundColor: '#1e40af',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#9ca3af',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SearchScreen;