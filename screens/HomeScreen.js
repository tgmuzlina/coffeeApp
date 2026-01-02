import React from "react";
import { View, Text, StyleSheet, FlatList, Pressable, Image } from "react-native";

export default function HomeScreen({navigation}) {

    const coffeeMenu = [
        { id: "1", name: "Latte", price: "RM 10.00", image: require("../assets/latte.jpg") },
        { id: "2", name: "Cappuccino", price: "RM 12.00", image: require("../assets/cappuccino.png") },
        { id: "3", name: "Espresso", price: "RM 8.00", image: require("../assets/espresso-2.png") },
        { id: "4", name: "Americano", price: "RM 9.00", image: require("../assets/americano.jpg") },
        { id: "5", name: "Spanish Latte", price: "RM 11.00", image: require("../assets/spanish-latte.png") },
        { id: "6", name: "Mocha", price: "RM 12.00", image: require("../assets/latte.jpg") },
        { id: "7", name: "Banana Spanish Latte", price: "RM 13.00", image: require("../assets/latte.jpg") },
        { id: "8", name: "Strawberry Americano", price: "RM 9.00", image: require("../assets/latte.jpg") },
    ];

    
  return (
    <View style={styles.container}>
        <Text style={styles.title}>Home (Coffee Menu)</Text>
        {/* <Text>Ini skrin Home untuk tab navigation.</Text> */}
      
        <FlatList
            style={styles.list}
            data={coffeeMenu}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <Pressable style={styles.card} onPress={() => navigation.navigate("Detail",{coffee: item}) }>
                    <Image source={item.image} style={styles.image} />
                    <View style={styles.info}>
                      <Text style={styles.coffeeName}>{item.name}</Text>
                      <Text style={styles.price}>{item.price}</Text>
                    </View>
                </Pressable>
            )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    // justifyContent: "center", 
    // alignItems: "center", 
    padding: 16,
    marginTop: 50,
    backgroundColor: "#F3E9DC"
  },
  title: { 
    fontSize: 22, 
    fontWeight: "800",
    textAlign: "center" 
  },

card: {
    flexDirection: "row", //untuk imej
    alignItems: "center", //untuk imej
    backgroundColor: "#FFF9F2",
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0D2C3",
  },
coffeeName: {
  fontSize: 16,
  fontWeight: "700",
  color: "#3B2A20",
  },
price: {
  marginTop: 6,
  color: "#6B5B4E",
  },
list: {
  marginTop: 10,
},
image: {
  width: 130,
  height: 90,
  borderRadius: 10,
  // marginBottom: 10,
},
info: {
  marginLeft: 12,
  flex: 1,
},
});


