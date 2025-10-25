import React from 'react';
import { SafeAreaView, View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ScrollView,StatusBar} from 'react-native';

const giftBoxImage = 'https://placehold.co/150x150/FFD700/000000?text=U%26G'; 
const thaiFlagIcon = 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Flag_of_Thailand.svg';
const appleIcon = 'https://www.freepnglogos.com/uploads/apple-logo-png/apple-logo-png-dallas-shootings-don-add-are-speech-zones-used-4.png';
const googleIcon = 'https://www.freepnglogos.com/uploads/google-logo-png/google-logo-png-suite-everything-you-need-know-about-google-newest-0.png';
const facebookIcon = 'https://www.freepnglogos.com/uploads/facebook-logo-icon/facebook-logo-icon-facebook-icon-png-images-icons-and-png-backgrounds-1.png';

export default function LoginScreen({ navigation }) {
  const handleLogin = () => {
    navigation.replace('Home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.bannerContainer}>
          <Image source={{ uri: giftBoxImage }} style={styles.bannerImage} />
          <Text style={styles.bannerTitle}>ใช้ Up&Go เป็นครั้งแรกใช่ไหม?</Text>
          <Text style={styles.bannerSubtitle}>รับส่วนลดสูงสุด 20% สำหรับการเรียกรถครั้งแรกของคุณ!</Text>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.inputLabel}>กรอกเบอร์โทรของคุณ</Text>
          
          <View style={styles.phoneInputContainer}>
            <TouchableOpacity style={styles.countryCodePicker}>
              <Image source={{ uri: thaiFlagIcon }} style={styles.flagIcon} />
              <Text style={styles.countryCodeText}>+66</Text>
              <Text style={styles.arrowDown}>▼</Text> 
            </TouchableOpacity>
            <View style={styles.inputSeparator} />
            <TextInput
              style={styles.phoneInput}
              placeholder="กรอกเบอร์โทรของคุณ"
              keyboardType="phone-pad"
              placeholderTextColor="#888"
            />
          </View>

          <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
            <Text style={styles.primaryButtonText}>เข้าสู่ระบบ</Text>
          </TouchableOpacity>

          <View style={styles.separatorContainer}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>หรือ</Text>
            <View style={styles.separatorLine} />
          </View>

          <TouchableOpacity style={styles.socialButton}>
            <Image source={{ uri: appleIcon }} style={styles.socialIcon} />
            <Text style={styles.socialButtonText}>ดำเนินการต่อด้วย Apple</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Image source={{ uri: googleIcon }} style={styles.socialIcon} />
            <Text style={styles.socialButtonText}>ดำเนินการต่อด้วย Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Image source={{ uri: facebookIcon }} style={styles.socialIcon} />
            <Text style={styles.socialButtonText}>ดำเนินการต่อด้วย Facebook</Text>
          </TouchableOpacity>


        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  bannerContainer: {
    backgroundColor: '#FFD700',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  bannerImage: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 15, 
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  bannerSubtitle: {
    fontSize: 16,
    color: '#333', 
    textAlign: 'center',
    marginTop: 8,
  },
  contentContainer: {
    padding: 20,
  },
  inputLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    alignItems: 'center',
    height: 55,
  },
  countryCodePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  flagIcon: {
    width: 24,
    height: 16,
    marginRight: 8,
  },
  countryCodeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  arrowDown: {
    fontSize: 10,
    color: '#333',
    marginLeft: 8,
  },
  inputSeparator: {
    width: 1,
    height: '60%',
    backgroundColor: '#ccc',
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 15,
    color: '#000',
  },
  primaryButton: {
    backgroundColor: '#FFD700', // เปลี่ยนเป็นสีเหลืองทอง
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  primaryButtonText: {
    color: '#000', // เปลี่ยนสีตัวอักษรเป็นสีดำ
    fontSize: 18,
    fontWeight: 'bold',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 30,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  separatorText: {
    marginHorizontal: 15,
    color: '#888',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  socialIcon: {
    width: 24,
    height: 24,
    marginRight: 15,
    resizeMode: 'contain',
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  footerText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginTop: 20,
  },
});