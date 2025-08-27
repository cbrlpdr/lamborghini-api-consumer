import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  img: {
    maxHeight: 100,
    maxWidth: 100,
    marginBlockEnd: 40
  },
  carBrand: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    fontFamily: 'sans-serif-thin'
  },
  carModel: {
    color: 'white',
    fontSize: 24,
    textAlign: 'center',
    fontFamily: 'sans-serif-light'
  },
  carImage: {
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    maxHeight: 100,
    marginBlock: 30
  },
  buyButton: {
    marginBlock: 10,
    borderRadius: 5,
    flexDirection: 'row',
    backgroundColor: '#059297',
    width: '60%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center'
  }
});