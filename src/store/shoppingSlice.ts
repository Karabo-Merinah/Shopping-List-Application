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
        },
        // deletes a shopping item using its ID
        deleteItem: (state, action: PayloadAction<number>) => {
            return state.filter(item => item.id !== action.payload)
        },
        // update an existing shopping item
        editItem: (state, action: PayloadAction<ShoppingItem>) => {
            // find the item using its ID
            const item = state.find(item => item.id === action.payload.id)
            // update the item if it exists
            if (item) {
                item.name = action.payload.name
                item.quantity = action.payload.quantity
            }
        },
        // mark an item as purchased or unpurchased
        checkPurchased: (state, action: PayloadAction<number>) => {
            // find the shopping item using its ID
            const item = state.find(item => item.id === action.payload)
            // change the purchased status
            if (item) {
                item.purchased = !item.purchased
            }
        },
        // load saved shopping items into the Redux state
        savedItems: (state, action: PayloadAction<ShoppingItem[]>) => {
            return action.payload
        }
    }
}
)

// export the generated action creator
export const { addItem, deleteItem, editItem, checkPurchased,savedItems } = shoppingSlice.actions
// export the reducer so it can be added to the Redux store
export default shoppingSlice.reducer