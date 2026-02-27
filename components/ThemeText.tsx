import { Text, TextProps } from 'react-native';

interface Props extends TextProps {
  variant?: 'h1' | 'h2';
}

export const ThemeText = ({ children, variant = 'h1', ...rest }: Props) => {
  return (
    <Text 
      style={{
        color: 'white',
        fontFamily: 'SpaceMono',
        fontSize: variant === 'h1' ? 70 : 40,
        textAlign: 'right',
        marginBottom: 10,
      }}
      numberOfLines={1}
      adjustsFontSizeToFit
      {...rest}
    >
      {children}
    </Text>
  );
};