import { View } from 'react-native';
import { CalculatorButton } from '../components/CalculatorButton';
import { ThemeText } from '../components/ThemeText';
import { Colors } from '../constants/colors';
import { useCalculator } from '../hooks/useCalculator';
import { globalStyles } from '../styles/global-styles';

export default function HomeScreen() {
  // Extraemos las funciones de tu Hook corregido [cite: 378]
  const { number, formula, buildNumber, clean } = useCalculator();

  return (
    <View style={globalStyles.background}>
      <View style={globalStyles.calculatorContainer}>
        
        {/* Pantalla de resultados  */}
        <ThemeText variant="h1">{formula}</ThemeText>
        <ThemeText variant="h2">{number}</ThemeText>

        {/* Fila 1: Botones de control  */}
        <View style={globalStyles.row}>
          <CalculatorButton label="C" color={Colors.lightGray} blackText onPress={clean} />
          <CalculatorButton label="+/-" color={Colors.lightGray} blackText onPress={() => {}} />
          <CalculatorButton label="del" color={Colors.lightGray} blackText onPress={() => {}} />
          <CalculatorButton label="÷" color={Colors.primary} onPress={() => {}} />
        </View>

        {/* Fila 2: Números 7, 8, 9 [cite: 380] */}
        <View style={globalStyles.row}>
          <CalculatorButton label="7" onPress={() => buildNumber('7')} />
          <CalculatorButton label="8" onPress={() => buildNumber('8')} />
          <CalculatorButton label="9" onPress={() => buildNumber('9')} />
          <CalculatorButton label="X" color={Colors.primary} onPress={() => {}} />
        </View>

        {/* Fila 3: Números 4, 5, 6 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="4" onPress={() => buildNumber('4')} />
          <CalculatorButton label="5" onPress={() => buildNumber('5')} />
          <CalculatorButton label="6" onPress={() => buildNumber('6')} />
          <CalculatorButton label="-" color={Colors.primary} onPress={() => {}} />
        </View>

        {/* Fila 4: Números 1, 2, 3 */}
        <View style={globalStyles.row}>
          <CalculatorButton label="1" onPress={() => buildNumber('1')} />
          <CalculatorButton label="2" onPress={() => buildNumber('2')} />
          <CalculatorButton label="3" onPress={() => buildNumber('3')} />
          <CalculatorButton label="+" color={Colors.primary} onPress={() => {}} />
        </View>

        {/* Fila 5: Cero y punto decimal */}
        <View style={globalStyles.row}>
          <CalculatorButton label="0" doubleSize onPress={() => buildNumber('0')} />
          <CalculatorButton label="." onPress={() => buildNumber('.')} />
          <CalculatorButton label="=" color={Colors.primary} onPress={() => {}} />
        </View>

      </View>
    </View>
  );
}