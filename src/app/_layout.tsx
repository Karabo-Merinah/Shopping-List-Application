import { Slot } from "expo-router"
import { Provider } from "react-redux"
import { store } from "@/store/store"

export default function RootLayout() {
    return (
        // makes the Redux store available to the application
        <Provider store={store}>
            <Slot />
        </Provider>
    )
}