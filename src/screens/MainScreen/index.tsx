import React from 'react';
import { Text, View } from 'react-native';

import { styles } from './styles';
import { CardView } from '../../components/CardView';

export function MainScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <CardView />
      </View>
    </View>
  );
}