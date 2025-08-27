import React, { useEffect, useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons'
import { styles } from './styles';
import { CAR_ASSETS_BASE_URL } from '../../consts/car';
import { CarModel } from './model';
import { loadCarData } from './actions';
import { ButtonRow } from '../ButtonRow';

export function CardView() {
  const [carData, setCarData] = useState<CarModel | null>(null);
  const [currentIndex, setCurrentIndex] = useState(1);

  useEffect(() => {
    (async () => {
      await loadCarData(currentIndex, setCarData)
      console.log(carData);
    })();
  }, [currentIndex])

  // HANDLERS -----------------
  const handleNextItem = () => {
    currentIndex<10 ? setCurrentIndex(currentIndex+1) : setCurrentIndex(1);
  }

  const handlePreviousItem = () => {
    currentIndex>1 ? setCurrentIndex(currentIndex-1) : setCurrentIndex(10);
  }


  // RENDERERS --------------------
  const renderLogoImage = () => (<Image
    style={styles.img}
    source={require('../../../assets/lamborghini_logo.png')}
  />);


  const renderCarDetails = () => (
    <View>
      <Text style={styles.carBrand}>LAMBORGHINI</Text>
      <Text style={styles.carModel}>{carData?.carName}</Text>
    </View>
  );

  const renderCarImage = () => (
    <Image
      style={styles.carImage}
      source={{ uri: `${CAR_ASSETS_BASE_URL + carData?.id}.png` }}
    />
  )

  const renderBuyButton = () => (
    <TouchableOpacity style={styles.buyButton} >
      <Ionicons name='cart' size={30} style={{marginRight: 5}} color={'#fff'}/>
      <Text style={styles.carModel}>Buy</Text>
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      {renderLogoImage()}
      {renderCarDetails()}
      {renderCarImage()}
      <ButtonRow
        handleNextItem={handleNextItem}
        handlePreviousItem={handlePreviousItem}
        price={carData?.price}
      />
      {renderBuyButton()}
    </View>
  );
}