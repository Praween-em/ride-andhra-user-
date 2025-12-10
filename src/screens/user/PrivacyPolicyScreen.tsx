import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';

const PrivacyPolicyScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <FontAwesome name="arrow-left" size={20} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={{ width: 20 }} />
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Privacy Policy for RideAndhra</Text>
        <Text style={styles.updateDate}>Last updated: November 28, 2025</Text>

        <Text style={styles.paragraph}>
          Welcome to RideAndhra. We value your trust and are committed to protecting your personal data.
          This Privacy Policy explains how we collect, use, and safeguard your information when you use our
          mobile application ("RideAndhra", "we", "our", "us").
        </Text>

        <Text style={styles.sectionTitle}>1. Information We Collect</Text>
        <Text style={styles.paragraph}>
          When you register and use RideAndhra, we may collect the following information:
          {'\n\n'}• Phone number (for OTP login and account verification){'\n'}
          • Name and profile details (optional){'\n'}
          • Location data (for pickup and drop services){'\n'}
          • Ride history and booking details{'\n'}
          • Contact details if you refer friends for rides{'\n'}
          • Device and app usage details (analytics & security){'\n'}
        </Text>

        <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
        <Text style={styles.paragraph}>
          We use your information to:
          {'\n\n'}• Allow you to book rides for yourself or others{'\n'}
          • Verify your identity via OTP{'\n'}
          • Show nearby drivers using your live location{'\n'}
          • Improve app performance and user experience{'\n'}
          • Provide customer support and safety assistance{'\n'}
          • Send updates, promotions, and referral rewards (only if you consent){'\n'}
        </Text>

        <Text style={styles.sectionTitle}>3. Location Permission</Text>
        <Text style={styles.paragraph}>
          RideAndhra uses your location to show available drivers and calculate routes and fares.
          We only access your location while the app is in use and do not share your live location
          with any third-party services without your consent.
        </Text>

        <Text style={styles.sectionTitle}>4. Sharing of Information</Text>
        <Text style={styles.paragraph}>
          We **do not sell or share** your personal data with any third-party advertisers.
          We may share limited information only when necessary:
          {'\n\n'}• With drivers – pickup location and passenger name{'\n'}
          • With authorities – only in legal or safety-related situations{'\n'}
          • With service providers – for OTP, payments, analytics, etc.{'\n'}
        </Text>

        <Text style={styles.sectionTitle}>5. Security of Your Data</Text>
        <Text style={styles.paragraph}>
          We use industry-standard security methods to protect your information.
          However, no online transaction is 100% risk-free. If you suspect unusual activity,
          please report it to our support team immediately.
        </Text>

        <Text style={styles.sectionTitle}>6. Your Rights</Text>
        <Text style={styles.paragraph}>
          You have the right to:
          {'\n\n'}• Access and update your profile data{'\n'}
          • Request account deletion{'\n'}
          • Disable promotional messages anytime{'\n'}
          • Control location and notification permissions from settings{'\n'}
        </Text>

        <Text style={styles.sectionTitle}>7. Children’s Privacy</Text>
        <Text style={styles.paragraph}>
          RideAndhra is not intended for children under the age of 16. We do not knowingly collect
          information from minors. If you believe a minor has used our app, please contact us.
        </Text>

        <Text style={styles.sectionTitle}>8. Changes to This Policy</Text>
        <Text style={styles.paragraph}>
          We may update this Privacy Policy occasionally. Any changes will be notified via the app
          or email. Continued use of the app means you accept the updated terms.
        </Text>

        <Text style={styles.sectionTitle}>9. Contact Us</Text>
        <Text style={styles.paragraph}>
          If you have any questions or privacy concerns, you can contact us at:
          {'\n\n'}📧 help.rideandhra@gmail.com{'\n'}
          📞 +91 98765 43210 (Customer Care)
        </Text>

        <Text style={{ marginTop: 32, textAlign: 'center', fontSize: 14, color: '#999' }}>
          © {new Date().getFullYear()} RideAndhra. All rights reserved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb',
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  content: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
  updateDate: { fontSize: 14, color: '#9ca3af', marginBottom: 24 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 24, marginBottom: 12 },
  paragraph: { fontSize: 16, lineHeight: 24, color: '#374151', textAlign: 'justify' },
});

export default PrivacyPolicyScreen;
