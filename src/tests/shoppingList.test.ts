import { configureStore } from "@reduxjs/toolkit"
import shoppingReducer, {addItem,deleteItem,editItem,checkPurchased,savedItems} from "../store/shoppingSlice"
import { beforeEach, test, expect } from "@jest/globals"

// create a Redux store for testing
const store = configureStore({
    reducer: {
        shopping: shoppingReducer
    }
})
// sample shopping item
const item = {
    id: 1,
    name: "Bread",
    quantity: 2,
    purchased: false
}

// clear the shopping list before each test
beforeEach(() => {
    store.dispatch(savedItems([]))
})

// test adding an item
test("Add shopping item", () => {
    store.dispatch(addItem(item))
    expect(store.getState().shopping).toEqual([item])
})

// test deleting an item
test("Delete shopping item", () => {
    store.dispatch(addItem(item))
    store.dispatch(deleteItem(1))
    expect(store.getState().shopping).toEqual([])
})

// test editing an item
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

// test marking an item as purchased
test("Mark item as purchased", () => {
    store.dispatch(addItem(item))
    store.dispatch(checkPurchased(1))

    expect(store.getState().shopping[0].purchased).toBe(true)
})
// test unmarking a purchased item
test("Unmark purchased item", () => {
    store.dispatch(addItem(item))
    store.dispatch(checkPurchased(1))
    store.dispatch(checkPurchased(1))
    expect(store.getState().shopping[0].purchased).toBe(false)
})
// test restoring saved shopping items
test("Restore saved items", () => {
    store.dispatch(savedItems([item]))

    expect(store.getState().shopping).toEqual([item])
})