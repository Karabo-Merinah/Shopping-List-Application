import { View, Text, StyleSheet, Switch } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Settings, Moon } from "lucide-react-native"
import { Colors } from "@/constants/colors"
import { BottomNavigation } from "@/components/bottomNavigation"

export default function SettingsPage() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>Settings</Text>
                        <Text style={styles.subtitle}> Manage your application preferences</Text>
                    </View>
                    <View style={styles.iconContainer}>
                        <Settings size={22} color={Colors.white} />
                    </View>
                </View>
                <Text style={styles.heading}>Appearance</Text>
                <View style={styles.card}>
                    <Moon size={24} color={Colors.secondaryText} />

                    <View style={styles.details}>
                        <Text style={styles.heading}>Dark mode</Text>
                    </View>
                    <Switch value={false}  />
                </View>

            </View>

            <BottomNavigation />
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
        paddingTop: 10,
        gap: 20
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: Colors.text
    },
    subtitle: {
        fontSize: 13,
        color: Colors.secondaryText
    },
    iconContainer: {
        backgroundColor: Colors.primary,
        width: 44,
        height: 44,
        borderRadius: 50,
        justifyContent: "center",
        alignItems: "center"
    },
    heading: {
        fontSize: 16,
        fontWeight: "bold",
        color: Colors.text
    },
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: 15,
        gap: 10
    },
    details: {
        flex: 1,
        gap: 5
    }
})