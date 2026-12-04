import { View, Text, Pressable, StyleSheet } from "react-native"
import { House, ShoppingBag, Settings } from "lucide-react-native"
import { Colors } from "@/constants/colors"
import { router, usePathname } from "expo-router"

export const BottomNavigation = () => {

    const pathname = usePathname()

    return (
        <View style={styles.container}>
            <Pressable style={[styles.button, pathname === "/" && styles.active]} onPress={() => router.replace("/")} accessible={true} accessibilityRole="button" accessibilityLabel="Home" accessibilityHint="Opens the shopping list page" accessibilityState={{ selected: pathname === "/" }}  >
                <House size={22} color={pathname === "/" ? Colors.white : Colors.secondaryText} />
                <Text style={[styles.label, pathname === "/" && styles.activeText]}> Home</Text>
            </Pressable>
            <Pressable style={[styles.button, pathname === "/purchased" && styles.active]} onPress={() => router.replace("/purchased")} accessible={true} accessibilityRole="button" accessibilityLabel="Purchased" accessibilityHint="Opens the purchased items page" accessibilityState={{ selected: pathname === "/purchased" }} >
                <ShoppingBag size={22} color={pathname === "/purchased" ? Colors.white : Colors.secondaryText} />
                <Text style={[styles.label, pathname === "/purchased" && styles.activeText]}> Purchased </Text>
            </Pressable>
            <Pressable style={[styles.button, pathname === "/settings" && styles.active]} onPress={() => router.replace("/settings")} accessible={true} accessibilityRole="button" accessibilityLabel="Settings" accessibilityHint="Opens the application settings page" accessibilityState={{ selected: pathname === "/settings" }} >
                <Settings size={22} color={pathname === "/settings" ? Colors.white : Colors.secondaryText} />
                <Text style={[styles.label, pathname === "/settings" && styles.activeText]}> Settings</Text>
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