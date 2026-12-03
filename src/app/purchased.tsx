import { View, Text, StyleSheet, FlatList } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { ShoppingBag } from "lucide-react-native"
import { Colors } from "@/constants/colors"
import { useSelector } from "react-redux"
import { RootState } from "@/store/store"
import { ShoppingItems } from "@/components/shoppingListItems"
import { BottomNavigation } from "@/components/bottomNavigation"

export default function Purchased() {

    const items = useSelector((state: RootState) => state.shopping)

    // filter items marked as purchased
    const purchasedItems = items.filter(item => item.purchased)

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>Purchased items</Text>
                        <Text style={styles.subtitle}>View your completed shopping items </Text>
                    </View>
                    <View style={styles.iconContainer}>
                        <ShoppingBag size={22} color={Colors.white} />
                    </View>
                </View>
                <View style={styles.direction}>
                    <Text style={styles.heading}>Completed items</Text>
                    <Text style={styles.subtitle}>
                        {purchasedItems.length} items
                    </Text>
                </View>
                <FlatList  data={purchasedItems} keyExtractor={item => item.id.toString()} renderItem={({ item }) => <ShoppingItems {...item} />}
                     contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}  ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <ShoppingBag size={65} color={Colors.secondaryText} />
                            <Text style={styles.heading}>  No purchased items  </Text>
                            <Text style={styles.subtitle}> Items marked as purchased will appear here. </Text>
                        </View>
                    }
                />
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
        gap: 15,
        paddingTop: 10
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    title: {
        fontSize: 24,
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
    direction: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    heading: {
        fontSize: 16,
        fontWeight: "bold",
        color: Colors.text
    },
    list: {
        flexGrow: 1,
        gap: 10
    },
    emptyState: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10
    }
})
