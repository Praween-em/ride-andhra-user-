import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, Alert, Image, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../navigation/AuthStackParamList';
import useUserStore from '../../store/userStore';
import { verifyOtp } from '../../api/authAPI';
import jwtDecode from 'jwt-decode';
import { OTPWidget } from '@msg91comm/sendotp-react-native';
import { useAuthStore } from '../../store/authStore';
import { MSG91_AUTH_KEY } from '../../config/constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

// Define JwtPayload interface to match backend
interface JwtPayload {
  id: string;
  sub: string;
  phoneNumber: string;
  role: 'user';
  name: string;
}

const LoginScreen = () => {
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList>>();
  const { setUser } = useUserStore();
  const { reqId, setReqId } = useAuthStore();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [otpSent, setOtpSent] = useState(false);
  const otpInputs = useRef<Array<TextInput | null>>([]);

  const handleSendOtp = async () => {
    if (phoneNumber.length !== 10) {
      Alert.alert('Invalid Phone Number', 'Please enter a valid 10-digit phone number.');
      return;
    }
    try {
      const data = {
        identifier: '91' + phoneNumber
      }
      const response = await OTPWidget.sendOTP(data);
      console.log('MSG91 sendOTP response:', response);

      if (response.type === "success") {
        setReqId(response.message); // Assuming reqId is directly in response.message
        setOtpSent(true); // Show OTP input fields
      } else {
        throw new Error(response.message || 'Failed to send OTP.');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send OTP. Please try again.');
      console.error(error);
    }
  };

  const handleVerifyOtp = async () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit OTP.');
      return;
    }
    if (!reqId) {
      Alert.alert('Error', 'Request ID not found. Please try sending the OTP again.');
      return;
    }

    try {
      // Step 1: Verify OTP with MSG91 Widget
      const widgetBody = { reqId, otp: enteredOtp };
      const widgetResponse = await OTPWidget.verifyOTP(widgetBody);
      console.log('MSG91 verifyOTP response:', widgetResponse);

      if (widgetResponse?.type !== 'success') {
        throw new Error(widgetResponse?.message || 'Invalid OTP reported by MSG91.');
      }

      // Step 2: Verify the Access Token received from the widget
      const accessTokenFromWidget = widgetResponse.message;
      const verifyUrl = new URL('https://control.msg91.com/api/v5/widget/verifyAccessToken');
      const verifyHeaders = {
        "Content-Type": "application/json",
        "Accept": "application/json",
      };
      const verifyBody = {
        "authkey": MSG91_AUTH_KEY,
        "access-token": accessTokenFromWidget
      };

      const tokenVerificationResponse = await fetch(verifyUrl, {
        method: 'POST',
        headers: verifyHeaders,
        body: JSON.stringify(verifyBody)
      });

      const tokenVerificationJson = await tokenVerificationResponse.json();
      console.log('MSG91 Token Verification response:', tokenVerificationJson);

      if (tokenVerificationJson?.type !== 'success') {
        throw new Error(tokenVerificationJson?.message || 'MSG91 token verification failed.');
      }

      // Step 3: All MSG91 checks passed, now verify with our own backend to get an app JWT
      const { accessToken, isNewUser } = await verifyOtp(phoneNumber, enteredOtp);
      await AsyncStorage.setItem('accessToken', accessToken);
      const decodedToken = jwtDecode<JwtPayload>(accessToken);

      setUser({
        id: decodedToken.sub, // Map 'sub' from JWT to 'id'
        name: isNewUser ? '' : decodedToken.name, // If new user, set name to empty string to trigger EnterNameScreen
        phoneNumber: decodedToken.phoneNumber,
        role: decodedToken.role as 'user',
        accessToken,
      });



    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to verify OTP. Please check your OTP and try again.');
      console.error(error);
    }
  };

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text.length === 1 && index < otp.length - 1) {
      otpInputs.current[index + 1]?.focus();
    } else if (text.length === 0 && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleOtpKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Image source={require('../../../assets/rideandhralogo.png')} style={styles.logo} />
          <Text style={styles.title1}> Login/ Signup to Continue </Text>


          {!otpSent ? (
            <>
              <TextInput
                placeholder="Phone Number"
                style={styles.input}
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
              <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
                <Text style={styles.buttonText}>Send OTP</Text>
              </TouchableOpacity>
              <Text style={{ fontSize: 12, color: 'gray', marginTop: 10, textAlign: 'center' }}>OTP will be sent to your phone number</Text>
              <Text style={{ fontSize: 10, color: 'gray', marginTop: 30, textAlign: 'center' }}>By clicking on send OTP, you agree to our terms and conditions</Text>
              <Text style={{ fontSize: 10, color: 'gray', marginTop: 5, textAlign: 'center' }}>Thanks for Choosing RideAndhra</Text>
              <Text style={{ fontSize: 10, color: 'gray', marginTop: 5, textAlign: 'center' }}>*T&C apply* </Text>
            </>
          ) : (
            <>
              <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    style={styles.otpInput}
                    keyboardType="number-pad"
                    maxLength={1}
                    onChangeText={(text) => handleOtpChange(text, index)}
                    onKeyPress={(e) => handleOtpKeyPress(e, index)}
                    value={digit}
                    ref={(input) => { otpInputs.current[index] = input; }}
                  />
                ))}
              </View>
              <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
                <Text style={styles.buttonText}>Verify OTP</Text>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  logo: {
    width: 1.25 * width,
    height: 220,
    resizeMode: 'contain',
    alignSelf: 'center',


  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FF5722',
    textAlign: 'center',
  },
  title1: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10,
    color: '#FF5722',
    textAlign: 'center',
  },
  input: {
    width: width * 0.8,
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 25,
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#FF5722',
    paddingVertical: 15,
    width: width * 0.8,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.8,
    marginBottom: 20,
  },
  otpInput: {
    width: 40,
    height: 50,
    borderColor: '#FF5722',
    borderWidth: 1,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 20,
  },
});

export default LoginScreen;