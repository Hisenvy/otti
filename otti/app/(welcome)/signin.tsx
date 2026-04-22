import { type Href, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import{ View, Image, Text, StyleSheet, TextInput, Pressable} from "react-native";




export default function SigninScreen() {
    return(
        <View style={styles.root}>
            <StatusBar />
            <Image style = {styles.Image} source={require("../../assets/images/crypto.png")}/>
            <View>
                <Text style={styles.firstText}>Sign In!</Text>
                <Text style={styles.secoundText}>Enter a Valid User Name & Password To Continue</Text>
            </View>
            <View style={styles.inputBox}>
                <TextInput style={styles.input} placeholder="Username"/>
                <TextInput style={styles.input} placeholder="Password" secureTextEntry={true}/>
            </View>
            <Pressable  onPress={() => router.push
                            ("/forgotpassword" as Href)} style={styles.buttonOne}>
                <Text style={styles.forgot}>Forgot Password</Text>
            </Pressable>
             <Pressable style={styles.loginButton}>
                <Text style={styles.loginText}>Login!</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    root: {
        backgroundColor: "#fff",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: 30
    },
    Image: {
        width: 400,
        height: 400


    },
    topText: {
        fontSize: 24,
        textAlign: "center",
        fontWeight: 600,
        marginTop: 20
    },

    
     firstText: {
        fontSize: 32,
        textAlign: "center",
        fontWeight: 600
    },

     secoundText: {
        fontSize: 18,
        textAlign: "center",
        color: "gray",
        fontWeight: 600,
        marginTop: 10
    },
    inputBox: {
        marginVertical:25
    },
    input:{
        padding: 30,
        width:300,
        borderWidth:1,
        borderColor:"gray",
        borderRadius:5,
        marginVertical:10
    }, 
    buttonOne: {
        width: 300,
        backgroundColor: "green",
        paddingVertical: 15,
        marginLeft: 40,
        borderRadius: 50,
        textAlign: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10
    },
    forgot:{
        color:"blue",
        textAlign:"right",
        fontWeight: 500,
        fontSize: 16 
    },
    forgotView:{
        width:300,
        display:"flex",
        flexDirection:"row",
        justifyContent:"flex-end"

    },
    loginButton:{
        width:300,
        padding:20,
        backgroundColor:"blue",
        borderRadius:5,
        marginTop:15,
        display:"flex",
        alignItems:"center",
        justifyContent:"center"

    },
    loginText:{
        color:"#fff",
        fontSize:16,
        fontWeight:500
    },
    

})