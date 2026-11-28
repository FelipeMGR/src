import React from 'react';

import {
    View,
    Text,
    StyleSheet
} from 'react-native';

import Colors from '../constants/Colors';

export default function Header({ title, subtitle }) {
    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                {title}
            </Text>

            {subtitle && (
                <Text style={styles.subtitle}>
                    {subtitle}
                </Text>
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
    },

    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: Colors.text,
    },

    subtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 5,
    },
});