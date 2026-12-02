import { View, Text, TextInput, Pressable, StyleSheet ,KeyboardAvoidingView} from "react-native"
import { Plus } from "lucide-react-native"
import { Colors } from "@/constants/colors"

export const AddItem = () => {
    return (
        <KeyboardAvoidingView>
        <View style={styles.container}>
            <Text style={styles.heading}>Add shopping item</Text>
            <Text style={styles.subline}> What do you need to buy?</Text>
            <Text>Item name</Text>
            <TextInput style={styles.input} placeholder="e.g. Butter" placeholderTextColor={'#717171'} />
            <Text>Quantity</Text>
            <TextInput style={styles.input} placeholder="e.g 2" placeholderTextColor={'#717171'} keyboardType="numeric" />
            <Pressable style={styles.button}>
                <Plus size={20} color={Colors.white} />
                <Text style={styles.buttonText}>Add Item</Text>
            </Pressable>

        </View>
        </KeyboardAvoidingView>
    )
}
const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        borderRadius: 15,
        padding: 20,
        gap: 10
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text
    },
    subline: {
        fontSize: 13,
        color: Colors.secondaryText,
        marginBottom: 5
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 8,
        padding: 12,
        color: Colors.text
    },
    button: {
        backgroundColor: Colors.primary,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        padding: 12,
        gap: 5,
        marginTop: 5
    },
    buttonText: {
        color: Colors.white,
        fontWeight: 'bold'
    }
})