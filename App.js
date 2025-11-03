import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';

export default function App() {
  const [item, setItem] = useState('');
  const [list, setList] = useState([]);

  const addItem = () => {
    if (item.trim().length === 0) return;
    setList([...list, item]);
    setItem('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Favorite Clothing Brands</Text>
      <Text style={styles.description}>Add your favorite brands to the list below!</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          value={item}
          onChangeText={setItem}
        />
        <Button title="ADD" onPress={addItem} />
      </View>

      <FlatList
        data={list}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.listItem}>
            <Text style={styles.listText}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#CFFFE2',
    padding: 20,
    width: '100%',
    borderWidth: 10,
    borderColor: '#4E56C0',
    borderRadius: 10,
    borderStyle: 'solid',
    
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#476EAE',
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: 'Brush Script MT',
    fontStyle: 'italic',
  },
  description: {
    fontSize: 25,
    color: '#476EAE',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Brush Script MT',
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
    
  },
  input: {
    flex: 1,
    borderWidth: 3,
    borderColor: '#0075ff',
    borderRadius: 8,
    padding: 10,
    backgroundColor: 'white',
    opacity:0.5,
    fontFamily: 'Brush Script MT',
  },
  listItem: {
    backgroundColor: '#A2D5C6',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    fontSize: 20
    
  },
  listText: {
    fontSize: 20,
    color: '#2c3e50',
    fontFamily: 'Brush Script MT',
  },
});
