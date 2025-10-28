import { StyleSheet } from "react-native";
import TextButton from "./TextButton";

export default function PercentageButton(props) {

  return (
    <TextButton
      title={props.percentage + "%"} 
      buttonStyle={{
        backgroundColor: '#2196F3',
      }}
      textStyles={{color: 'white'}}
      onTab={props.onTab}
      />
  );
}