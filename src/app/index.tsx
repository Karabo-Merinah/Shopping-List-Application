import { View, StyleSheet } from "react-native"
import { Header } from "@/components/header"
import { AddItem } from "@/components/addItem"
import { SafeAreaView } from "react-native-safe-area-context"
import { Colors } from "@/constants/colors"
import { BottomNavigation } from "@/components/bottomNavigation"
import { ShoppingList } from "@/components/ShoppingList"
import { useState } from "react"

export default function Home() {

const [isAdding, setIsAdding] = useState(false)

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Header onAddItem={() => setIsAdding(true)} />
                <AddItem />
                <ShoppingList/>
            </View>
            <BottomNavigation />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background
    },
    content: {
        flex:1,
        gap: 15
    }
})