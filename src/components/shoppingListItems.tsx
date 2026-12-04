import { type ShoppingItem } from "../../types/shoppingItem";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native"
import { Square, SquareCheck, Pencil, Trash2 } from "lucide-react-native"
import { Colors } from "@/constants/colors"
import { useDispatch } from "react-redux"
import { AppDispatch } from "@/store/store"
import { deleteItem, checkPurchased } from "@/store/shoppingSlice"
import { useState } from "react"
import { EditItemForm } from "./editItemForm"
import { usePathname } from "expo-router"


export const ShoppingItems = (item: ShoppingItem) => {

    const [isEditing, setIsEditing] = useState(false)
    //get the current page
    const pathname = usePathname()
    // access the Redux dispatch function
    const dispatch = useDispatch<AppDispatch>()
    // ask the user to confirm before deleting an item
    const onDelete = () => {
        Alert.alert("Delete Item", `Are you sure you want to delete ${item.name}?`,
            [{ text: "Cancel", style: "cancel" },
            { text: "Delete", style: "destructive", onPress: () => dispatch(deleteItem(item.id)) }]
        )
    }

    // change the purchased status of the selected item
    const handlePurchased = () => {
        dispatch(checkPurchased(item.id))
    }
    return (
        <View style={styles.container}>
            <Pressable onPress={handlePurchased} accessible={true} accessibilityRole="checkbox" accessibilityLabel={item.name} accessibilityHint="Changes the purchased status of this item" accessibilityState={{ checked: item.purchased }}>
                {item.purchased ? (
                    <SquareCheck size={24} color={Colors.primary} />
                ) : (
                    <Square size={24} color={Colors.secondaryText} />
                )}
            </Pressable>
            <View style={styles.details}>
                <Text style={[styles.name, item.purchased && styles.purchased]}>{item.name}</Text>
                <Text style={styles.quantity}> Quantity: {item.quantity}</Text>
            </View>
            {/* only display the edit button on the home page */}
            {pathname === "/" && (
                <Pressable onPress={() => setIsEditing(true)} accessible={true} accessibilityRole="button" accessibilityLabel={`Edit ${item.name}`} accessibilityHint="Opens the form to edit this item">
                    <Pencil size={20} color={Colors.secondaryText} />
                </Pressable>
            )}
            <Pressable onPress={onDelete} accessible={true} accessibilityRole="button" accessibilityLabel={`Delete ${item.name}`} accessibilityHint="Opens a delete confirmation dialog" >
                <Trash2 size={18} color={Colors.primary} />
            </Pressable>
            {/* display the edit modal when the pencil button is pressed */}
            {isEditing && (
                <EditItemForm item={item} visible={isEditing} onClose={() => setIsEditing(false)} />
            )}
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