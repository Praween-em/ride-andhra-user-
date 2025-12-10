import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';


const HelpAndSupportScreen = ({ navigation }: any) => {
  const supportOptions = [
    {
      title: 'Contact Us',
      icon: 'envelope',
      content: 'For any support, email us at support@rideandhra.com',
    },
    {
      title: 'Call Us',
      icon: 'phone',
      content: 'Call us at +91 1234567890 for immediate assistance.',
    },
    {
      title: 'FAQs',
      icon: 'question-circle',
      content: 'Check out our frequently asked questions for quick answers.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                    <FontAwesome name="arrow-left" size={20} color="#333" />
                  </TouchableOpacity>
          <Text style={styles.headerTitle}>Help & Support</Text>
        </View>

        <View style={styles.content}>
          {supportOptions.map((option, index) => (
            <TouchableOpacity key={index} style={styles.optionCard}>
              <FontAwesome name={option.icon as any} size={24} color="#FF5722" />
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionContent}>{option.content}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
    backgroundColor: '#f3f4f6',
  },
  header: {
    padding: 20,
    flexDirection: 'row',
    backgroundColor: 'white',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    alignContent: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  content: {
    padding: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  optionTextContainer: {
    marginLeft: 16,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  optionContent: {
    marginTop: 4,
    color: '#6b7280',
  },
});

export default HelpAndSupportScreen;
