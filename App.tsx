import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ButtonProps {
  title: string,
}

function Button(props: ButtonProps) {
  return (
    <TouchableOpacity>
      <View style={styles.button}>
        <Text>
          {props.title}
        </Text>
      </View>
    </TouchableOpacity>
  )
}


export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.textprincipal}>
        Hello Word!
      </Text>

      <Text style={styles.text}>
        This is my firs App
      </Text>

      <Button title='Vamos começar nossa aventura'/>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textprincipal: {
    padding: 16,
    fontSize: 32,
    fontWeight: 'bold',
  },
  text: {
    color: '#f66da9',
    fontSize: 20,
    paddingBottom: 24,
    fontWeight: '400',
  },
  button: {
    backgroundColor: '#808080',
    padding: 24,
    borderRadius: 16,
  }
});
