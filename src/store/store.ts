import { configureStore } from "@reduxjs/toolkit"
import shoppingReducer from "./shoppingSlice"

// registers the reducer
export const store = configureStore({
    reducer: {
        shopping: shoppingReducer
    }
})

// define the type of the application state
export type RootState = ReturnType<typeof store.getState>
// defines the type of the dispatch function
export type AppDispatch = typeof store.dispatch