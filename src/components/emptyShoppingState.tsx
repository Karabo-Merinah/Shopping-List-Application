import { View, Text, Image, StyleSheet } from "react-native"
import { Colors } from "@/constants/colors"

export const EmptyShoppingState = () => {
    return (
        <View style={styles.container}>
            {/* empty shopping list illustration */}
            <Image source={require("../../assets/illustration/empty_shopping_state.png")} style={styles.image} resizeMode="contain" />
            {/* empty state message */}
            <Text style={styles.title}>Your shopping list is empty</Text>
            <Text style={styles.description}>Tap the shopping cart button to add your first item.</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        gap: 10
    },
    image: {
        width: 230,
        height: 230
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: Colors.text,
        textAlign: "center"
    },
    description: {
        fontSize: 14,
        color: Colors.secondaryText,
        textAlign: "center"
    }
})