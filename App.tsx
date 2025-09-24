import { Text, View, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import{ useState } from 'react';
import Header from "./src/components/header";
//import Form from './src/components/form';




export default function App() {

  //Guardar o estado da tarefa
  const [task, setTask] = useState("");

  //Guardar o estado da lista de tarefas
  const [tasks, setTasks] = useState([]);

  //Guarda o estado do index para edição de tarefas
  const [indexSelecionado, setIndexSelecionado] = useState(-1);

  function saveTask() {
    const copiaTasks = [...tasks];
    copiaTasks.push(task);

    setTasks(copiaTasks);
    setTask("");

  }

  function removeTask(indexRecebido:number) {
    const filteredArray = tasks.filter(
      (item,index)=> index !== indexRecebido);
    setTasks(filteredArray);
  }
  function editTask() {
    const copiaTasks = [...tasks];
    copiaTasks[indexSelecionado] = task;
    setTasks(copiaTasks);
    
    setIndexSelecionado(-1);
    setTask("");
  }

  return (
    <View style={styles.container}>
      <Header/>


      <View style={styles.containerForm}>
        
        <TextInput 
         value={task}
         onChangeText={ (txt) => setTask(txt) }
         placeholder="Input New Task"
         style={styles.input} />

        <TouchableOpacity style={styles.button} onPress={indexSelecionado === -1 ? saveTask : editTask}>
          <Text style={styles.textButton}>Save</Text>
        </TouchableOpacity>

      </View>

      

  

    
    //LISTAGEM DE TAREFAS
     <View style={styles.containerCards}>
      <FlatList 
        data={tasks}
        renderItem={({item, index}) => (

            <View style={styles.card}>
                <Text style={styles.text}>{item}</Text>
              
              <View style={styles.contentButton}>
                <TouchableOpacity 
                style={styles.borderButton}
                onPress={()=>
                {
                  setTask(item);
                  setIndexSelecionado(index);
                }
                  
                } >
                  <Text style={styles.textButtonOptions}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                style={styles.borderButton}
                onPress={ () => removeTask(index)}>
                  <Text style={styles.textButtonOptions}>Delete</Text>
                </TouchableOpacity>

              </View>
              
            </View>

        )}
      />  
    

      <Text style={styles.textTotal}>
        Total of Tasks: {tasks.length} 
     </Text>   
     </View> 

     
    </View>

    
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    //justifyContent:'center',
    //alignItems:'center'
  },
  containerForm: {
    flexDirection: "row",
    paddingTop: 10,
    paddingBottom: 10,
  },
  text: {
    fontSize: 20
  },
  input: {
    flex: 1,
    height: 40,
    borderBottomWidth: 1,
    backgroundColor: "#d8aaaaff",
    borderBottomColor: "#6100AD",
    marginLeft: 6,
    borderRadius: 4,

  },
  button: {
    height: 40,
    backgroundColor: "#6100AD",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    marginLeft: 6,
    marginRight: 6,
    borderRadius: 4,
  },
  textButton: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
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
  textTotal:{  
    textAlign:"right",
   }

})