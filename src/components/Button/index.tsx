import { ImageComponent, Text, TouchableOpacity, View } from 'react-native';

import { styles } from './styles';

interface ButtonProps {
  title: string,
}

export function Button(props: ButtonProps) {
  return (
    <TouchableOpacity>
      <View style={styles.button}>
        <Text>
          {props.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
