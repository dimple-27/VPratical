import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import data from '../data.json';
import RadioButton from '../components/RadioButton';
import CustomTextInput from '../components/CustomTextInput';

export default function Homescreen() {
  const [qList, setQList] = useState([]);
  console.log(data);
  useEffect(() => {
    setQList(data.data.sections[0].questions);
  }, []);

  const getQuestionList = () => {
    axios
      .get('https://dummyjson.com/c/84cf-8e6a-4ca4-ab6f')
      .then(response => {
        // Handle successful response
        console.log(response.data);
      })
      .catch(error => {
        // Handle error
        console.error(error);
      });
  };

  const renderListItem = ({ item }) => (
    <View
      style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}
    >
      <Text>{item.question}</Text>
      {item.type === 'text' ? (
        <CustomTextInput
          placeholder={'enter ans'}
          onChange={text => {
          }}
        />
      ) : item.type === 'single_choice' ? (
        <>
          {item.questionOptions.map((option) => (
            <RadioButton
              key={option.id} // Important for list rendering performance
              label={option.label}
              isSelected={false}
              onPress={() => handlePress(option.id)}
            />
          ))}
        </>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView>
      <FlatList
        data={qList}
        renderItem={renderListItem}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
