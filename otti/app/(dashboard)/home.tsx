import { View, Text, Image, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";



export default function HomeScreen() {
    return(
        <View style={styles.root}>
            <StatusBar/>
           <View style={{padding: 20}}>
             <View style={styles.profileRow}>
                <View>
                    <Text style={{
                        fontWeight: 500,
                        textTransform: "uppercase",
                        fontSize: 16,
                        marginBottom: 10
                        }}>Your balance</Text>
                    <Text style={{
                        fontWeight: 600,
                        fontSize: 32,

                    }}>$1,234.56</Text>
                </View>
                <Image style={styles.profile} source={require("../../assets/images/my face.webp")}/>
            </View>
            <View style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                width: "100%",
                justifyContent: "space-between",
                marginVertical: 40
            }}>
                <View style={styles.actionBox}>
                    <Image style={{
                        width: 50,
                        height: 50
                    }} source={require("../../assets/images/buy chart.jpg")}/>
                    <Text style={{
                        textTransform: "uppercase",
                        fontWeight: 500,
                        fontSize: 16
                    }}>Buy</Text>
                </View>
                  <View style={styles.actionBox1}>
                    <Image style={{
                        width: 50,
                        height: 50
                    }} source={require("../../assets/images/sell coin.jpg")}/>
                    <Text style={{
                        textTransform: "uppercase",
                        fontWeight: 500,
                        fontSize: 16
                    }}>Sell</Text>
                </View>
                   <View style={styles.actionBox2}>
                    <Image style={{
                        width: 50,
                        height: 50
                    }} source={require("../../assets/images/sell coin.jpg")}/>
                    <Text style={{
                        textTransform: "uppercase",
                        fontWeight: 500,
                        fontSize: 16
                    }}>Exchange</Text>
                </View>
            </View>
           </View>
        </View>
    )
}


const styles = StyleSheet.create({
    root: {
        width: "100%",
        height: "100%",
        padding: 10
    },
    profile: {
        width: 50,
        height: 50,
        borderRadius: 50,
    },
    profileRow: {
        display: "flex",
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between",
        alignItems: "center"
    },
    actionBox: {
        width: "30%",
        height: 120,
        backgroundColor: "#1f4b22",
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 10
    },
    actionBox1: {
        width: "30%",
        height: 120,
        backgroundColor: "green",
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 10
    },
     actionBox2: {
        width: "30%",
        height: 120,
        backgroundColor: "yellow",
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 10
    }
})