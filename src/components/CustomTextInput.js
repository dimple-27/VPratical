import React from 'react';
import { StyleSheet, TextInput } from 'react-native';

export default function CustomTextInput({ text, onChange ,customStyle,placeholder}) {
  return (
    <TextInput
      value={text}
      onChangeText={(value)=>onChange(value)}
      style={{...styles.container,...customStyle}}
      placeholder={placeholder}
      placeholderTextColor={'grey'}
      
    />
  );
}

const styles = StyleSheet.create({
  container:{
        backgroundColor: '#111827',
        borderColor: 'grey',
        borderRadius: 15,
        borderWidth:2,
        width: '100%',
        opacity: 0.5,
        height:50,
        marginBottom:15,
        color:'white'
      }
});
