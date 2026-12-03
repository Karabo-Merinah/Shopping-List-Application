import { Slot } from "expo-router"
import { Provider, useSelector, useDispatch } from "react-redux"
import { store, AppDispatch, RootState } from "@/store/store"
import { useEffect, useState } from "react"
import { getItems, saveItems } from "@/storage/shoppingStorage"
import { savedItems } from "@/store/shoppingSlice"
import { ActivityIndicator, Alert } from "react-native"

const ShoppingLayout = () => {

    const [isLoaded, setIsLoaded] = useState(false)
    const dispatch = useDispatch<AppDispatch>()
    const items = useSelector((state: RootState) => state.shopping)
    // load previously saved shopping items when the application opens
    useEffect(() => {
        const loadItems = async () => {
            try {
                // retrieve saved shopping items from AsyncStorage
                const storedItems = await getItems()
                // restore the saved shopping items into the store
                dispatch(savedItems(storedItems))
                // confirm that loading was successful and allow automatic saving
                setIsLoaded(true)
            } catch (error) {
                console.error("Error loading shopping items:", error)
                // notify the user that their saved shopping items could not be loaded
                Alert.alert("Loading failed", "Unable to load your shopping items.")
            }
        }
        // call the function to load saved shopping items
        loadItems()
    }, [dispatch])

    //  save shopping items whenever the shopping list changes
    useEffect(() => {
        const storeItems = async () => {
            try {
                // save the updated shopping items from Redux to AsyncStorage
                await saveItems(items)
            } catch (error) {
                console.error("Error saving shopping items:", error)
                // notify the user that their recent changes could not be saved
                Alert.alert("Saving failed", "Unable to save your shopping items.")
            }
        }
        // only save items after the previously saved items have been successfully loaded
        if (isLoaded) {
            storeItems()
        }
        // run this effect whenever the shopping items or loading status changes
    }, [items, isLoaded])

    // display loading indicator while retrieving items
    if (!isLoaded) {
        return <ActivityIndicator size="large" />
    }
    return <Slot />
}

export default function RootLayout() {
    return (
        <Provider store={store}>
            <ShoppingLayout />
        </Provider>
    )
}