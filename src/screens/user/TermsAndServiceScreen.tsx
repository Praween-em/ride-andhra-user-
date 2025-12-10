import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';

const TermsAndServiceScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <FontAwesome name="arrow-left" size={20} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Service</Text>
        <View style={{ width: 20 }} />
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Terms of Service</Text>
        <Text style={styles.updateDate}>Last updated: November 28, 2025</Text>

        <Text style={styles.paragraph}>
          Welcome to RideAndhra. By using our mobile application and services, you
          agree to comply with the Terms & Conditions mentioned below. These
          terms apply to all users of the app who register, book rides, refer
          friends, or use any feature of RideAndhra.
        </Text>

        {/* Section 1 */}
        <Text style={styles.sectionTitle}>1. User Registration</Text>
        <Text style={styles.paragraph}>
          • Users must register using a valid mobile number.{'\n'}
          • OTP verification is required to access the app.{'\n'}
          • You must provide accurate and truthful information.{'\n'}
          • Users must be at least 16 years of age to use RideAndhra.{'\n'}
        </Text>

        {/* Section 2 */}
        <Text style={styles.sectionTitle}>2. Service Usage</Text>
        <Text style={styles.paragraph}>
          • Users can book rides for themselves or for friends/family.{'\n'}
          • Once a driver accepts a ride, cancellation charges may apply.{'\n'}
          • RideAndhra is only a platform connecting riders with drivers.{'\n'}
          • We are not responsible for any direct dispute between rider and driver.{'\n'}
        </Text>

        {/* Section 3 */}
        <Text style={styles.sectionTitle}>3. Payments & Charges</Text>
        <Text style={styles.paragraph}>
          • Ride fare is calculated based on distance, time, and surge pricing.{'\n'}
          • Online payment and cash payment options may be available.{'\n'}
          • Any fraudulent transaction will lead to account suspension.{'\n'}
        </Text>

        {/* Section 4 */}
        <Text style={styles.sectionTitle}>4. Referrals & Rewards</Text>
        <Text style={styles.paragraph}>
          • Users may refer friends using their unique referral code.{'\n'}
          • Rewards are subject to verification and RideAndhra’s policy.{'\n'}
          • Misuse of referral system can result in account termination.{'\n'}
        </Text>

        {/* Section 5 */}
        <Text style={styles.sectionTitle}>5. Safety & Responsibilities</Text>
        <Text style={styles.paragraph}>
          • Users must provide correct pickup and drop details.{'\n'}
          • Wearing a helmet (for bike rides) is strongly recommended.{'\n'}
          • Emergency/SOS features must be used only when required.{'\n'}
          • Illegal activity during a ride is strictly prohibited.{'\n'}
        </Text>

        {/* Section 6 */}
        <Text style={styles.sectionTitle}>6. Account Termination</Text>
        <Text style={styles.paragraph}>
          We reserve the right to suspend or terminate your account if:{'\n\n'}
          • Fraud or misuse is detected{'\n'}
          • Fake mobile number or identity is used{'\n'}
          • Abuse or harassment of drivers or support staff occurs{'\n'}
          • Legal authorities request for account deactivation{'\n'}
        </Text>

        {/* Section 7 */}
        <Text style={styles.sectionTitle}>7. Limitation of Liability</Text>
        <Text style={styles.paragraph}>
          RideAndhra acts only as a technology platform. We are not responsible
          for any loss, damage, injury, delay, or dispute caused during a ride.
          Users must exercise personal judgment and safety precautions.
        </Text>

        {/* Section 8 */}
        <Text style={styles.sectionTitle}>8. Changes to Terms</Text>
        <Text style={styles.paragraph}>
          We may update these Terms of Service from time to time. Users will be
          notified through the app or email. Continued use of our services
          indicates acceptance of the updated terms.
        </Text>

        {/* Section 9 */}
        <Text style={styles.sectionTitle}>9. Contact Us</Text>
        <Text style={styles.paragraph}>
          For any support, legal queries, or complaints, contact us:{'\n\n'}
          📧 help.rideandhra@gmail.com{'\n'}
          📞 +91 98765 43210 (Customer Care)
        </Text>

        <Text style={{ marginTop: 32, textAlign: 'center', fontSize: 14, color: '#999' }}>
          © {new Date().getFullYear()} RideAndhra. All rights reserved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

// STYLES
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

export default TermsAndServiceScreen;
