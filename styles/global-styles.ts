import { StyleSheet } from 'react-native';
import { Colors } from '../constants/colors'; // [cite: 279] corregido a minúsculas

export const globalStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: Colors.background, // [cite: 285]
  },
  calculatorContainer: {
    flex: 1,
    justifyContent: 'flex-end', // [cite: 289]
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row', // [cite: 294]
    justifyContent: 'center',
    marginBottom: 18,
  },
  button: {
    height: 80,
    width: 80,
    borderRadius: 100, // [cite: 300]
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
});