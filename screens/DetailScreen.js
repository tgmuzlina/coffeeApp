import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

export default function DetailScreen({route, navigation}) {

  const { coffee } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Coffee Detail</Text>
      {/* <Text>Ini skrin Detail untuk Coffee Menu.</Text> */}

      {/* Nama Kopi */}
      <Text style={styles.name}>
        {coffee?.name ?? "Nama kopi tidak tersedia"}
      </Text>

      {/* Harga Kopi */}
      <Text style={styles.price}>
        {coffee?.price ?? "-"}
      </Text>

      {/* Penerangan ringkas (optional) */}
      <Text style={styles.description}>
        Kopi ini sesuai untuk dinikmati pada bila-bila masa.
      </Text>

      {/* Butang Back */}
      <Pressable style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 16,
    backgroundColor: "#F3E9DC", 
  },
  title: { 
    fontSize: 22, 
    fontWeight: "800",
    marginBottom: 16,
    color: "#3B2A20", 
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#3B2A20",
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    color: "#6B5B4E",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: "#6B5B4E",
    textAlign: "center",
    marginBottom: 20,
  },  
  button: {
    backgroundColor: "#6F4E37",
    padding: 12,
    borderRadius: 10,
    width: 120,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "800",
    textAlign: "center",
  },
});
