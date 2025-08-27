import React from 'react';
import { Button, Text, View } from 'react-native';
import { styles } from './styles';

interface ButtonRowProps{
    handleNextItem: () => void,
    handlePreviousItem: () => void,
    price?: string
}
export function ButtonRow({handleNextItem, handlePreviousItem, price} : ButtonRowProps) {
  return (
    <View style={styles.container}>
        <Button title="<" color={'#fc0'} onPress={handlePreviousItem}></Button>
        <Text style={styles.price}>{price}</Text>
        <Button title=">" color={'#fc0'}  onPress={handleNextItem}></Button>
    </View>
  );
}