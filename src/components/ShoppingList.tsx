import { View, Text, FlatList, StyleSheet } from "react-native"
import { ShoppingItem } from "../../types/shoppingItem"
import { ShoppingItems } from "./shoppingListItems"
import { Colors } from "@/constants/colors"
import { useSelector } from "react-redux"
import { RootState } from "@/store/store"
import { EmptyShoppingState } from "./emptyShoppingState"


export const ShoppingList = () => {

    // get shopping items from the Redux store
    const items = useSelector((state: RootState) => state.shopping)
    return (
        <View style={styles.container}>
            <View style={styles.direction}>
                <Text style={styles.heading}>My shopping list</Text>
                <Text style={styles.count}>{items.length} items</Text>
            </View>
            <FlatList data={items} keyExtractor={(item) => item.id.toString()} renderItem={({ item }) => <ShoppingItems {...item} />} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}  ListEmptyComponent={EmptyShoppingState}/>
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
        gap: 10,
        flexGrow:1
    }
})