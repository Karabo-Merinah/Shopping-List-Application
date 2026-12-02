import { View, Text, Pressable, StyleSheet } from "react-native"
import { House, ShoppingBag, Settings } from "lucide-react-native"
import { Colors } from "@/constants/colors"
import { useState } from "react"

export const BottomNavigation = () => {

    const [active, setActive] = useState("Home")

    return (
        <View style={styles.container}>
            <Pressable style={[styles.button, active === "Home" && styles.active]} onPress={() => setActive("Home")}>
                <House size={22}color={active === "Home" ? Colors.white : Colors.secondaryText}/>
                <Text style={[styles.label, active === "Home" && styles.activeText]}>Home</Text>
            </Pressable>
            <Pressable  style={[styles.button, active === "Purchased" && styles.active]}  onPress={() => setActive("Purchased")}>
                <ShoppingBag size={22} color={active === "Purchased" ? Colors.white : Colors.secondaryText}/>
                <Text style={[styles.label, active === "Purchased" && styles.activeText]}>Purchased</Text>
            </Pressable>
            <Pressable style={[styles.button, active === "Settings" && styles.active]}  onPress={() => setActive("Settings")}>
                <Settings size={22} color={active === "Settings" ? Colors.white : Colors.secondaryText}/>
                <Text style={[styles.label, active === "Settings" && styles.activeText]}>Settings</Text>
            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 15,
        padding: 8,
        gap: 10
    },
    button: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: 10,
        gap: 5
    },
    active: {
        backgroundColor: Colors.primary
    },
    label: {
        fontSize: 12,
        color: Colors.secondaryText
    },
    activeText: {
        color: Colors.white
    }
})