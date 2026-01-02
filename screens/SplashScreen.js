// import React from "react";
import { View, Text, StyleSheet, Pressable,  Image } from "react-native";

export default function SplashScreen({navigation}) {
  return (
    <View style={styles.container}>

    {/* Image */}
    <Image source={require("../assets/coffee.png")} style={styles.logo}/>

        {/* Title */}
      <Text style={styles.title}>Coffee App</Text>
      <Text style={styles.subtitle}>Fresh coffee, everyday</Text>

        {/* Button */}
      <Pressable style={styles.button} onPress={() => navigation.navigate("Login")}>
        <Text style={styles.buttonText}>Start</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    backgroundColor: "#F3E9DC", 
},
  logo: {
    width: 140,
    height: 140,
    marginBottom: 20,
  },

  title: { 
    fontSize: 28, 
    fontWeight: "700",
    color: "#3B2A20",
},
  subtitle: {
    fontSize: 14,
    color: "#6B5B4E",
    marginBottom: 24,
  },
  button: { 
    backgroundColor: "#6F4E37",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
},
  buttonText: { 
    color: "#fff",
    fontWeight: "700",
    fontSize: 16, 
},
});