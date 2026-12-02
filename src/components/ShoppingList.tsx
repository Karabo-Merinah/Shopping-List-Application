import { View, Text, FlatList, StyleSheet } from "react-native"
import { ShoppingItem } from "../../types/shoppingItem"
import { ShoppingItems } from "./shoppingListItems"
import { Colors } from "@/constants/colors"

export const ShoppingList = () => {

    const items: ShoppingItem[] = [
        { id: 1, name: "Milk", quantity: 2, purchased: false },
        { id: 2, name: "Bread", quantity: 1, purchased: true },
        { id: 3, name: "Butter", quantity: 3, purchased: false }
    ]
    return (
        <View style={styles.container}>
            <View style={styles.direction}>
                <Text style={styles.heading}>My shopping list</Text>
                <Text style={styles.count}>{items.length} items</Text>
            </View>
            <FlatList data={items} keyExtractor={(item) => item.id.toString()} renderItem={({ item }) => <ShoppingItems {...item} />} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 15
    },
    direction: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text
    },
    count: {
        fontSize: 13,
        color: Colors.secondaryText
    },
    list: {
        gap: 10
    }
})