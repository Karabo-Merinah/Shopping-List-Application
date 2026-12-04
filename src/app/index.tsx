import { View, StyleSheet, Pressable, Modal } from "react-native"
import { Header } from "@/components/header"
import { AddItem } from "@/components/addItem"
import { SafeAreaView } from "react-native-safe-area-context"
import { Colors } from "@/constants/colors"
import { BottomNavigation } from "@/components/bottomNavigation"
import { ShoppingList } from "@/components/ShoppingList"
import { useState } from "react"
import { X } from "lucide-react-native"


export default function Home() {

    const [isAdding, setIsAdding] = useState(false)

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Header onAddItem={() => setIsAdding(true)} />
                <ShoppingList />
            </View>
            <BottomNavigation />
            <Modal visible={isAdding} transparent={true} animationType="fade" onRequestClose={() => setIsAdding(false)} >
                <View style={styles.overlay}>
                    <View style={styles.modal} accessibilityViewIsModal={true}>
                        <Pressable style={styles.closeButton} onPress={() => setIsAdding(false)} accessible={true} accessibilityRole="button" accessibilityLabel="Close add item form" accessibilityHint="Closes the form without adding an item" >
                            <X size={24} color={Colors.text} />
                        </Pressable>
                        <AddItem onClose={() => setIsAdding(false)} />
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingHorizontal: 20
    },
    content: {
        flex: 1,
        gap: 15,
        paddingTop: 10
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        padding: 20
    },
    modal: {
        backgroundColor: Colors.white,
        borderRadius: 15,
        padding: 15
    },
    closeButton: {
        alignSelf: "flex-end",
        marginBottom: 10
    }
})