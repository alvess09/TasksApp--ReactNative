import { StyleSheet,Text, View }  from "react-native";

export default function Header(){
    return(
        <View style={styles.container}>
            <Text style={styles.titlle}>Tasks App</Text>
        </View>
    )
};

const styles = StyleSheet.create({
    container:{
        backgroundColor: "#6100AD",
        height: 80,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 20,
    },
    titlle:{
        color: '#FFF',
        textTransform: 'uppercase',
        fontSize: 20,
        fontWeight: 'bold'
    }
})