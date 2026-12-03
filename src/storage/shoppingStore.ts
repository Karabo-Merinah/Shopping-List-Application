import AsyncStorage from "@react-native-async-storage/async-storage"
import { ShoppingItem } from "../../types/shoppingItem"

// save shopping items to AsyncStorage
export const saveItems = async (items: ShoppingItem[]) => {
    try {
        await AsyncStorage.setItem("shoppingItems", JSON.stringify(items))
    } catch (error) {
        console.error("Error saving shopping items:", error)
    }
}

// retrieve saved shopping items
export const getItems = async (): Promise<ShoppingItem[]> => {
    try {
        const items = await AsyncStorage.getItem("shoppingItems")
        return items ? JSON.parse(items) : []
    } catch (error) {
        console.error("Error retrieving shopping items:", error)
        return []
    }
}