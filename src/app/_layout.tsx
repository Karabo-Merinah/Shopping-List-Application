import { Slot } from "expo-router"
import { Provider, useSelector, useDispatch } from "react-redux"
import { store, AppDispatch, RootState } from "@/store/store"
import { useEffect, useState } from "react"
import { getItems, saveItems } from "@/storage/shoppingStorage"
import { savedItems } from "@/store/shoppingSlice"
import { ActivityIndicator } from "react-native"

const ShoppingLayout = () => {

    const [isLoaded, setIsLoaded] = useState(false)
    const dispatch = useDispatch<AppDispatch>()

    // get shopping items from Redux
    const items = useSelector((state: RootState) => state.shopping)
    // load saved items when the application opens
    useEffect(() => {
        const loadItems = async () => {
            const storedItems = await getItems()
            dispatch(savedItems(storedItems))
            setIsLoaded(true)
        }
        loadItems()
    }, [dispatch])

    // save shopping items whenever they change
    useEffect(() => {
        if (isLoaded) {
            saveItems(items)
        }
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