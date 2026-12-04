import { configureStore } from "@reduxjs/toolkit"
import shoppingReducer, {addItem,deleteItem,editItem,checkPurchased,savedItems} from "../store/shoppingSlice"
import { beforeEach, test, expect } from "@jest/globals"

// Create a Redux store for testing
const store = configureStore({
    reducer: {
        shopping: shoppingReducer
    }
})

// Sample shopping item
const item = {
    id: 1,
    name: "Bread",
    quantity: 2,
    purchased: false
}

// Clear the shopping list before each test
beforeEach(() => {
    store.dispatch(savedItems([]))
})

// Test adding an item
test("Add shopping item", () => {
    store.dispatch(addItem(item))

    expect(store.getState().shopping).toEqual([item])
})

// Test deleting an item
test("Delete shopping item", () => {
    store.dispatch(addItem(item))
    store.dispatch(deleteItem(1))

    expect(store.getState().shopping).toEqual([])
})

// Test editing an item
test("Edit shopping item", () => {
    store.dispatch(addItem(item))

    const updatedItem = {
        id: 1,
        name: "Milk",
        quantity: 3,
        purchased: false
    }

    store.dispatch(editItem(updatedItem))

    expect(store.getState().shopping).toEqual([updatedItem])
})

// Test marking an item as purchased
test("Mark item as purchased", () => {
    store.dispatch(addItem(item))
    store.dispatch(checkPurchased(1))

    expect(store.getState().shopping[0].purchased).toBe(true)
})

// Test unmarking a purchased item
test("Unmark purchased item", () => {
    store.dispatch(addItem(item))
    store.dispatch(checkPurchased(1))
    store.dispatch(checkPurchased(1))

    expect(store.getState().shopping[0].purchased).toBe(false)
})

// Test restoring saved shopping items
test("Restore saved items", () => {
    store.dispatch(savedItems([item]))

    expect(store.getState().shopping).toEqual([item])
})