import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Alert, Platform } from "react-native"
import { Plus } from "lucide-react-native"
import { Colors } from "@/constants/colors"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addItem } from "@/store/shoppingSlice"
import { AppDispatch, RootState } from "@/store/store"


interface AddItemProps {
    onClose: () => void
}

export const AddItem = ({ onClose }: AddItemProps) => {

    const [name, setName] = useState("")
    const [quantity, setQuantity] = useState("")
    const dispatch = useDispatch<AppDispatch>()
    const items = useSelector((state: RootState) => state.shopping)

    const addItems = () => {
        // check if the item name is empty
        if (name.trim() === "") {
            Alert.alert("Error", "Please enter an item name")
            return
        }

        // check if the quantity is valid
        if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) {
            Alert.alert("Error", "Please enter a valid quantity")
            return
        }
        // check whether the shopping item already exists
        const itemExists = items.some(
            item => item.name.trim().toLowerCase() === name.trim().toLowerCase()
        )
        // prevent the user from adding a duplicate item
        if (itemExists) {
            Alert.alert("Item already exists", "This item is already in your shopping list. Please update its quantity instead.")
            return
        }
        // add the new item to Redux
        dispatch(addItem({
            id: Date.now(),
            name: name.trim(),
            quantity: Number(quantity),
            purchased: false
        }))
        // clear the input fields
        setName("")
        setQuantity("")

        //close the modal 
        onClose()

        //notify the user 
        Alert.alert("Success", "Item added successfully")
    }
    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <View style={styles.container}>
                <Text style={styles.heading} accessibilityRole="header"> Add shopping item</Text>
                <Text style={styles.subline}> What do you need to buy? </Text>
                <Text>Item name</Text>
                <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="e.g. Butter" placeholderTextColor={'#717171'} accessibilityLabel="Item name" accessibilityHint="Enter the name of the shopping item" />
                <Text>Quantity</Text>
                <TextInput value={quantity} onChangeText={setQuantity} style={styles.input} placeholder="e.g 2" placeholderTextColor={'#717171'} keyboardType="numeric" accessibilityLabel="Quantity" accessibilityHint="Enter the number of items you need" />
                <Pressable style={styles.button} onPress={addItems} accessible={true} accessibilityRole="button" accessibilityLabel="Add Item" accessibilityHint="Adds the item to your shopping list" >
                    <Plus size={20} color={Colors.white} />
                    <Text style={styles.buttonText}>Add Item</Text>
                </Pressable>
            </View>
        </KeyboardAvoidingView>
    )
}
const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        borderRadius: 15,
        padding: 20,
        gap: 10
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text
    },
    subline: {
        fontSize: 13,
        color: Colors.secondaryText,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        padding: 12,
        color: Colors.text
    },
    button: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        padding: 12,
        gap: 5,
        marginTop: 5
    },
    buttonText: {
        color: Colors.white,
        fontWeight: 'bold'
    }
})