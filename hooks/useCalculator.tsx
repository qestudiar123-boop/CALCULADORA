import { useState } from 'react';

export const useCalculator = () => {
  const [number, setNumber] = useState('0'); // [cite: 336]
  const [formula, setFormula] = useState('0');

  const clean = () => {
    setNumber('0');
    setFormula('0');
  };

  const buildNumber = (numberString: string) => {
    // Evitar múltiples puntos [cite: 346]
    if (number.includes('.') && numberString === '.') return;

    if (number.startsWith('0') || number.startsWith('-0')) {
      if (numberString === '.') {
        setNumber(number + numberString);
      } else if (numberString === '0' && number.includes('.')) {
        setNumber(number + numberString);
      } else if (numberString !== '0' && !number.includes('.')) {
        setNumber(numberString);
      } else {
        setNumber(number + numberString);
      }
    } else {
      setNumber(number + numberString); // [cite: 360]
    }
  };

  return {
    number,
    formula,
    buildNumber,
    clean,
  };
};