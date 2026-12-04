import { useState } from "react"
import { View, Text, TextInput, Modal, Pressable, StyleSheet, Alert } from "react-native"
import { Colors } from "@/constants/colors"
import { ShoppingItem } from "../../types/shoppingItem"
import { useDispatch } from "react-redux"
import { AppDispatch } from "@/store/store"
import { editItem } from "@/store/shoppingSlice"

interface EditModalProps {
    item: ShoppingItem
    visible: boolean
    onClose: () => void
}
export const EditItemForm = ({ item, visible, onClose }: EditModalProps) => {

    const [name, setName] = useState(item.name)
    const [quantity, setQuantity] = useState(item.quantity.toString())

    const dispatch = useDispatch<AppDispatch>()

    // update the shopping item
    const handleEdit = () => {

        // validate the item name
        if (name.trim() === "") {
            Alert.alert("Error", "Please enter an item name")
            return
        }

        // validate the quantity
        if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) {
            Alert.alert("Error", "Please enter a valid quantity")
            return
        }

        // update the item in Redux
        dispatch(editItem({
            ...item,
            name: name.trim(),
            quantity: Number(quantity)
        }))

        // close the modal
        onClose()

        Alert.alert("Success", "Item updated successfully")
    }

    return (
        <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={onClose}>
            <View style={styles.overlay}>
                <View style={styles.modal} accessibilityViewIsModal={true}>
                    <Text style={styles.heading} accessibilityRole="header">Edit Item</Text>
                    <Text style={styles.label}>Item name</Text>
                    <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Enter item name" accessibilityLabel="Item name" accessibilityHint="Enter the updated item name" />
                    <Text style={styles.label}>Quantity</Text>
                    <TextInput style={styles.input} value={quantity} onChangeText={setQuantity} keyboardType="numeric" placeholder="Enter quantity" accessibilityLabel="Quantity" accessibilityHint="Enter the updated quantity" />
                    <View style={styles.buttons}>
                        <Pressable style={styles.cancelButton} onPress={onClose} accessible={true} accessibilityRole="button" accessibilityLabel="Cancel" accessibilityHint="Closes the form without saving changes" >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </Pressable>
                        <Pressable style={styles.saveButton} onPress={handleEdit} accessible={true} accessibilityRole="button" accessibilityLabel="Save Changes" accessibilityHint="Saves the updated shopping item">
                            <Text style={styles.saveText}>Save Changes</Text>
                        </Pressable>

                    </View>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20
    },
    modal: {
        width: "100%",
        maxWidth: 400,
        backgroundColor: Colors.white,
        borderRadius: 15,
        padding: 20,
        gap: 12
    },
    heading: {
        fontSize: 20,
        fontWeight: "bold",
        color: Colors.text
    },
    label: {
        fontSize: 14,
        color: Colors.text
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        padding: 12,
        color: Colors.text
    },
    buttons: {
        flexDirection: "row",
        gap: 10,
        marginTop: 10
    },
    cancelButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        padding: 12,
        alignItems: "center"
    },
    saveButton: {
        flex: 1,
        backgroundColor: Colors.primary,
        borderRadius: 8,
        padding: 12,
        alignItems: "center"
    },
    cancelText: {
        color: Colors.text,
        fontWeight: "500"
    },
    saveText: {
        color: Colors.white,
        fontWeight: "500"
    }
})