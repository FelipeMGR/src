import React from 'react';

import {
    View,
    Text,
    TextInput,
    StyleSheet
} from 'react-native';

import Colors from '../constants/Colors';

export default function CustomInput({
    label,
    placeholder,
    value,
    onChangeText,
    keyboardType = 'default'
}) {
    return (
        <View style={styles.container}>

            <Text style={styles.label}>
                {label}
            </Text>

            <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor={Colors.textSecondary}
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 16,
    },

    label: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 8,
    },

    input: {
        height: 50,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        paddingHorizontal: 14,
        fontSize: 15,
        color: Colors.text,
    },
});