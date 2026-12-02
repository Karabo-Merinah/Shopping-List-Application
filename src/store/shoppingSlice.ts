import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { ShoppingItem } from "../../types/shoppingItem"

// initial state of the shopping list starts as an empty array
const initialState: ShoppingItem[] = []

// create a Redux slice
const shoppingSlice = createSlice({
    // name of this slice redux will use this to generate action types
    name: "shopping",

    // initial state for this slice
    initialState,

    // functions that update the state
    reducers: {

        // add a new item to the shopping list
        addItem: (state, action: PayloadAction<ShoppingItem>
        ) => {
            // add the new item to the state array
            state.push(action.payload)
        }
    }
})

// export the generated action creator
export const { addItem } = shoppingSlice.actions
// export the reducer so it can be added to the Redux store
export default shoppingSlice.reducer