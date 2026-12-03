import AsyncStorage from "@react-native-async-storage/async-storage"
import { ShoppingItem } from "../../types/shoppingItem"
// save shopping items to AsyncStorage
export const saveItems = async (items: ShoppingItem[]) => {
    // convert the shopping items array into a JSON string and save it
    await AsyncStorage.setItem("shoppingItems", JSON.stringify(items))
}
// load previously saved shopping items from AsyncStorage
export const getItems = async (): Promise<ShoppingItem[]> => {
    // retrieve saved shopping items using the storage key
    const data = await AsyncStorage.getItem("shoppingItems")
    // convert the saved JSON string back into an array
    // return an empty array if no shopping items have been saved
    return data ? JSON.parse(data) : []
}