import React from 'react';

import {
    View,
    Text,
    StyleSheet
} from 'react-native';

import Colors from '../constants/Colors';

export default function DrinkCard({
    nome,
    custo
}) {
    return (
        <View style={styles.card}>

            <View style={styles.info}>
                <Text style={styles.name}>
                    {nome}
                </Text>

                <Text style={styles.description}>
                    Custo de produção
                </Text>
            </View>

            <Text style={styles.price}>
                R$ {Number(custo).toFixed(2).replace('.', ',')}
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },

    info: {
        flex: 1,
    },

    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.text,
    },

    description: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 4,
    },

    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.secondary,
    },
});