import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';

export default function RoundButton({
  butttonText,
  customStyle,
  buttonTextStyle,
  onPressButton
}) {
  return (
    <Pressable style={{ ...styles.container, ...customStyle }} onPress={onPressButton}>
      <Text style={{ ...styles.buttonText, ...buttonTextStyle }}>
        {butttonText}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderColor: 'grey',
    borderRadius: 25,
    borderWidth: 2,
    height: 50,
    width: '100%',
    alignItems:'center',
    justifyContent:'center'
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
  },
});
