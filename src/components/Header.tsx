import { StyleSheet, View, Text } from "react-native"
import { ShoppingCartPlus } from "lucide-react-native"
import { Colors } from "@/constants/colors"

export const Header = () => {
    return (
        <View style={styles.direction}>
            <View style={styles.header_subline}>
                <Text style={styles.header}>ShopIt</Text>
                <Text style={styles.subline}>  Your shopping assistant </Text>
            </View>
            <View style={styles.cart}>
                <ShoppingCartPlus size={22} color={Colors.white} />
            </View>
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
        alignItems: 'center',
        marginBottom: 20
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