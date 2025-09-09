import { Alert, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import CustomTextInput from '../components/CustomTextInput';
import RoundButton from '../components/RoundButton';
import { getAuth, createUserWithEmailAndPassword } from '@react-native-firebase/auth';

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const emailRegex =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  const onSignUpClick = () => {
    if (email === '' && password === '') {
      Alert.alert('Please enter email and password');
    } else if (!emailRegex.test(email)) {
      Alert.alert('Please enter valid email');
    } else if (password.length < 6) {
      Alert.alert('Password length should be at least 6 characters');
    } else {
      createUserOnFirebase();
    }
  };

  const createUserOnFirebase = () => {
    createUserWithEmailAndPassword(
      getAuth(),
      email,
      password,
    )
      .then(() => {
        console.log('User account created & signed in!');
      })
      .catch(error => {
        if (error.code === 'auth/email-already-in-use') {
          console.log('That email address is already in use!');
        }
        if (error.code === 'auth/invalid-email') {
          console.log('That email address is invalid!');
        }
        console.error(error);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Create Account</Text>
      <Text style={styles.desText}>Signup here to continue your journey</Text>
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
        Already have Account?
        <Text onPress={() => navigation.navigate('Login')}> Login </Text>
      </Text>
      <RoundButton
        butttonText={'SingUp'}
        customStyle={{ marginTop: 50 }}
        onPressButton={() => onSignUpClick()}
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
