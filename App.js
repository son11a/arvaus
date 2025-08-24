import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, Alert } from 'react-native';
import {useState, useRef} from 'react';
export default function App() {
  
  const [text, setText] = useState("");
  const [text2, setText2] = useState("Guess a number between 1-100");
  const [guess, setGuess] = useState(parseFloat(0));
const number = useRef(Math.floor(Math.random() * 100) + 1);
  
const buttonPressed = () => {

 setGuess(prev => prev + 1);

    if(parseFloat(text) < number.current){

      setText2("Your guess " + text + " is too low")
      
    }
    else if(parseFloat(text) > number.current){
setText2("Your guess " + text + " is too high")

    }
    else if(parseFloat(text) === number.current){

Alert.alert("You guessed the number in " + (guess + 1) + " guesses")

    }


};
  
  return (
    <View style={{flex: 1}} >

      <View style={{flex: 2, alignItems: 'center',
    justifyContent: 'flex-end'}}>

          <Text>{text2}</Text>
      </View>

    <View style={{flex: 1, alignItems: 'center',
    justifyContent: 'center'}}>

      <TextInput  
  onChangeText={text => setText(text)} 
  value={text} 
   keyboardType='numeric'
  style = {{borderWidth: 1,
  borderColor: "#000",
    height: 50,
    width: 250,
    borderStyle: 'solid',
    borderColor: "#020202ff"}}
  />
    </View>
    <View style={{flex: 2, alignItems: 'center',
    justifyContent: 'flex-start'}}>

    <Button onPress={buttonPressed} title="Make guess" />
    </View>
      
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
});
