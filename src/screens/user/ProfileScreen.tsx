import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useUserStore from '../../store/userStore';
import { FontAwesome } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { ProfileStackParamList } from '../../navigation/ProfileNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

type ProfileScreenNavigationProp = StackNavigationProp<ProfileStackParamList, 'ProfileMain'>;

interface ProfileRowProps {
  label: string;
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  onPress: () => void;
  isLast?: boolean;
}

const ProfileRow = ({ label, icon, onPress, isLast }: ProfileRowProps) => (
  <TouchableOpacity onPress={onPress} style={[styles.profileRow, !isLast && styles.profileRowBorder]}>
    <View style={styles.profileRowLeft}>
      <FontAwesome name={icon} size={20} color="#6b7280" />
      <Text style={styles.profileLabel}>{label}</Text>
    </View>
    <FontAwesome name="chevron-right" size={16} color="#9ca3af" />
  </TouchableOpacity>
);

const ProfileScreen = ({ navigation }: { navigation: ProfileScreenNavigationProp }) => {
  const { user, clearUser, fetchUserRating } = useUserStore();
  const nav = useNavigation();

  useEffect(() => {
    fetchUserRating();
  }, [fetchUserRating]);

  const handleLogout = async () => {
    clearUser();
    await AsyncStorage.removeItem('accessToken');
    nav.reset({
      index: 0,
      routes: [{ name: 'AuthStack' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.userInfoCard}>
          <Image source={require('../../../assets/iconUser.png')} style={styles.avatar} />
          <Text style={styles.userName}>{user?.name ?? 'User'}</Text>
          <Text style={styles.userPhone}>{user?.phoneNumber ?? '1234567890'}</Text>
          {user?.rating !== undefined && (
            <View style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <FontAwesome
                  key={star}
                  name={star <= (user?.rating || 0) ? 'star' : 'star-o'}
                  size={20}
                  color="#FFD700"
                  style={styles.starIcon}
                />
              ))}
              <Text style={styles.ratingText}>{user?.rating?.toFixed(1)}</Text>
            </View>
          )}
        </View>

        <View style={styles.optionsCard}>
          <ProfileRow icon="rupee" label="My Wallet" onPress={() => navigation.navigate('MyWallet')} />
          <ProfileRow icon="gift" label="Refer & Earn" onPress={() => navigation.navigate('ReferAndEarn')} />
          <ProfileRow icon="shield" label="Privacy Policy" onPress={() => navigation.navigate('PrivacyPolicy')} />
          <ProfileRow icon="question-circle" label="Help & Support" onPress={() => navigation.navigate('HelpAndSupport')} />
          <ProfileRow icon="file-text" label="Terms & Service" onPress={() => navigation.navigate('TermsAndService')} isLast />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <FontAwesome name="sign-out" size={20} color="white" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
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
  content: {
    padding: 16,
  },
  userInfoCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 100,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  userPhone: {
    color: '#6b7280',
    marginVertical: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  starIcon: {
    marginHorizontal: 1,
  },
  ratingText: {
    marginLeft: 6,
    fontSize: 16,
    color: '#4b5563',
  },
  editButton: {
    marginTop: 16,
    backgroundColor: '#e0f2fe',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  editButtonText: {
    color: '#0c4a6e',
    fontWeight: 'bold',
  },
  optionsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  profileRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
},
  profileRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileLabel: {
    fontSize: 16,
    marginLeft: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    borderRadius: 12,
    padding: 16,
  },
  logoutText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});

export default ProfileScreen;