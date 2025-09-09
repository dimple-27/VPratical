import { Alert, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import CustomTextInput from '../components/CustomTextInput';
import RoundButton from '../components/RoundButton';
import {
  getAuth,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const emailRegex =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  
  const onLoginClick = () => {
    if (email === '' && password === '') {
      Alert.alert('Please enter email and password');
    } else if (!emailRegex.test(email)) {
      Alert.alert('Please enter valid email');
    } else if (password.length < 6) {
      Alert.alert('Password length should be at least 6 characters');
    } else {
      handleLogin();
    }
  };

  const handleLogin = async () => {
    const auth = getAuth();
    signInWithEmailAndPassword(auth, email, password)
      .then(userCredential => {
        // Signed in successfully
        const user = userCredential.user;
        console.log('User signed in:', user);
        navigation.navigate('Home');
      })
      .catch(error => {
        // Handle errors during sign-in
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error('Sign-in error:', errorCode, errorMessage);
        // ... display error message to the user
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Welcome Back</Text>
      <Text style={styles.desText}>Login to continue your journey</Text>
      <View style={styles.innerContainer}>
        <CustomTextInput
          placeholder={'Email Address'}
          text={email}
          onChange={text => {
            setEmail(text);
          }}
        />
        <CustomTextInput
          placeholder={'Password'}
          text={password}
          onChange={text => {
            setPassword(text);
          }}
        />
      </View>
      <Text style={styles.desText}>
        Don't have Account?
        <Text onPress={() => navigation.navigate('Signup')}>
          {' '}
          Create Account{' '}
        </Text>
      </Text>

      <RoundButton
        butttonText={'Login'}
        customStyle={{ marginTop: 50 }}
        onPressButton={() => onLoginClick()}
      />
    </View>
  );
  
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
    flex: 1,
    padding: 20,
  },
  headerText: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
  },
  desText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'thin',
    opacity: 0.5,
  },
  innerContainer: {
    marginTop: 20,
    width: '100%',
  },
});
