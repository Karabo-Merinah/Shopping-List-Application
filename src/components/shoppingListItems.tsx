import { type ShoppingItem } from "../../types/shoppingItem";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native"
import { Square, SquareCheck, Pencil, Trash2 } from "lucide-react-native"
import { Colors } from "@/constants/colors"
import { useDispatch } from "react-redux"
import { AppDispatch } from "@/store/store"
import { deleteItem } from "@/store/shoppingSlice"


export const ShoppingItems = (item: ShoppingItem) => {

    // access the Redux dispatch function
    const dispatch = useDispatch<AppDispatch>()
    // Ask the user to confirm before deleting an item
    const onDelete = () => {
        Alert.alert("Delete Item", `Are you sure you want to delete ${item.name}?`,
            [
                {
                    text: "Cancel", style: "cancel"
                },
                {
                    text: "Delete", style: "destructive",
                    onPress: () => dispatch(deleteItem(item.id))
                }
            ]
        )
    }

    return (
        <View style={styles.container}>
            <Pressable>
                {item.purchased ? (
                    <SquareCheck size={22} color={Colors.primary} />
                ) : (<Square size={22} color={Colors.primary} />)}
            </Pressable>
            <View style={styles.details}>
                <Text style={[styles.name, item.purchased && styles.purchased]}>{item.name}</Text>
                <Text style={styles.quantity}>Quantity: {item.quantity}</Text>
            </View>
            <Pressable>
                <Pencil size={18} color={Colors.secondaryText} />
            </Pressable>
            <Pressable onPress={onDelete}>
                <Trash2 size={18} color={Colors.primary} />
            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 10,
        padding: 15,
        gap: 15
    },
    details: {
        flex: 1,
        gap: 5
    },
    name: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.text
    },
    quantity: {
        fontSize: 13,
        color: Colors.secondaryText
    },
    purchased: {
        textDecorationLine: 'line-through',
        color: Colors.secondaryText
    }
})