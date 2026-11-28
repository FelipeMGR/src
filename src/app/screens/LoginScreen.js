
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Alert,
    Pressable
} from 'react-native';

import { useRouter } from 'expo-router';
import CustomButton from '../../components/CustomButton';
import Colors from '../../constants/Colors';

export default function LoginScreen() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    function entrar() {
        if (!email.trim() || !senha.trim()) {
            Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
            return;
        }

        if (!email.includes('@')) {
            Alert.alert('Atenção', 'Informe um e-mail válido.');
            return;
        }

        router.replace('/screens/HomeScreen');
    }

    return (
        <View style={styles.container}>

            <View style={styles.logoContainer}>
                <Text style={styles.logo}>Drink Calculator</Text>
                <Text style={styles.subtitle}>
                    Calcule seus drinks com facilidade
                </Text>
            </View>

            <View style={styles.form}>
                <Text style={styles.title}>Bem-vindo!</Text>

                <Text style={styles.description}>
                    Entre na sua conta para continuar.
                </Text>

                <Text style={styles.label}>E-mail</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Digite seu e-mail"
                    placeholderTextColor={Colors.textSecondary}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Text style={styles.label}>Senha</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Digite sua senha"
                    placeholderTextColor={Colors.textSecondary}
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry
                />

                <CustomButton
                    title="Entrar"
                    onPress={entrar}
                />

            </View>

            <Text style={styles.footer}>
                Drink Calculator © 2026
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        padding: 25,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 45,
    },
    logo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: Colors.text,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 8,
    },
    form: {
        backgroundColor: Colors.surface,
        padding: 22,
        borderRadius: 16,
        elevation: 3,
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        color: Colors.text,
    },
    description: {
        color: Colors.textSecondary,
        marginTop: 7,
        marginBottom: 25,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 8,
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 10,
        paddingHorizontal: 14,
        fontSize: 15,
        color: Colors.text,
        marginBottom: 20,
        backgroundColor: Colors.background,
    },
    footer: {
        textAlign: 'center',
        color: Colors.textSecondary,
        marginTop: 35,
        fontSize: 12,
    },
});
