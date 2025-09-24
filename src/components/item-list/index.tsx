import { Text, StyleSheet, View, TouchableOpacity } from "react-native";


type Props = {  
    item: string;
    name: string;
    idade: number;
    setTask: React.Dispatch<React.SetStateAction<string>>
    setIndexSelecionado: React.Dispatch<React.SetStateAction<number>>;
    index: number;
    removeTask: (indexRecebido:number) => void;
}


export default function ItemList(props:Props) {
return <View style={styles.card}>
                <Text style={styles.text}>{props.item}</Text>
              
              <View style={styles.contentButton}>
                <TouchableOpacity 
                    style={styles.borderButton}
                    onPress={()=>
                        {
                        props.setTask(props.item);
                        props.setIndexSelecionado(props.index);
                                        
                        } 
                    }
                ><Text style={styles.textButtonOptions}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                style={styles.borderButton}
               onPress={ () => props.removeTask(props.index)}
               >
                  <Text style={styles.textButtonOptions}>Delete</Text>
                </TouchableOpacity>

              </View>
              
            </View>;

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 18
  },
  containerCards:{
    padding: 20,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth:1,
    borderBottomColor:"#6100AD",
    borderColor:"#ddd",
    paddingBottom:10,
    alignItems:"center",
    marginBottom: 5,

  },
  contentButton: {
    flexDirection: "row",
    
  },
  borderButton: {
    borderWidth: 1,
    borderColor: "#6100AD",
    marginHorizontal: 5,
    paddingHorizontal:10,
    paddingVertical:3,
  },
  textButtonOptions:{
    color: "#6100AD",
    fontSize:18,
    
  },

})
