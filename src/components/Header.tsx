import { StyleSheet, View, Text, Pressable } from "react-native"
import { ShoppingCartPlus } from "lucide-react-native"
import { Colors } from "@/constants/colors"


interface HeaderProps {
    onAddItem: () => void
}

export const Header = ({ onAddItem }: HeaderProps) => {
    return (
        <View style={styles.direction}>
            <View style={styles.header_subline}>
                <Text style={styles.header} accessibilityRole="header"> ShopIt</Text>
                <Text style={styles.subline}>Your shopping assistant</Text>
            </View>
            <Pressable style={styles.cart} onPress={onAddItem} accessible={true} accessibilityRole="button" accessibilityLabel="Add shopping item" accessibilityHint="Opens the add item form" >
                <ShoppingCartPlus size={22} color={Colors.white} />
            </Pressable>
        </View>
    )
}
const styles = StyleSheet.create({
    header_subline: {
        flexDirection: 'column',
        gap: 5
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text
    },
    subline: {
        fontSize: 14,
        color: Colors.secondaryText
    },
    direction: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    cart: {
        backgroundColor: Colors.primary,
        width: 44,
        height: 44,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'
    }
})