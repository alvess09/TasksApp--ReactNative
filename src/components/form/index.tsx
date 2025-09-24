import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Form(){
    return (
        <View style={styles.container}>
            <TextInput placeholder="Input New Task"style={styles.input}/>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.textButton}>Save</Text>
            </TouchableOpacity>

        </View>
    )
 }

 const styles = StyleSheet.create({
    container:{
        flexDirection:"row",
        paddingTop:10,
    },
    input:{
        flex:1,
        height:40,
        borderBottomWidth:1,
        backgroundColor:"#d8aaaaff",
        borderBottomColor:"#6100AD",
        marginLeft:6,
        borderRadius:4,

    },
    button:{
        height:40,
        backgroundColor:"#6100AD",
        justifyContent:"center",
        alignItems:"center",
        paddingHorizontal:20,
        marginLeft:6,
        marginRight:6,
        borderRadius:4,   
    },
    textButton:{
        color:"#fff",
        fontWeight:"bold",
        fontSize:18,    
    }   


 })