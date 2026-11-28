
import React from 'react';
import { useRouter } from 'expo-router';
import {
    View,
    Text,
    StyleSheet,
    ScrollView
} from 'react-native';

import CustomButton from '../../components/CustomButton';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';

export default function HomeScreen() {
    const router = useRouter();

    function sair() {
        router.replace('/');
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>

                <Header
                    title="Drink Calculator"
                    subtitle="Calcule o custo dos seus drinks!"
                />

                <View style={styles.welcome}>
                    <Text style={styles.welcomeTitle}>
                        Bem-vindo!
                    </Text>

                    <Text style={styles.welcomeText}>
                        Descubra quanto custa preparar cada drink
                        de maneira simples e rápida.
                    </Text>
                </View>

                <View style={styles.mainCard}>
                    <Text style={styles.cardTitle}>
                        Vamos preparar um drink?
                    </Text>

                    <Text style={styles.cardDescription}>
                        Informe os ingredientes e descubra
                        o custo total da sua receita.
                    </Text>

                    <CustomButton
                        title="Calcular Drink"
                        onPress={() =>
                            router.push('/screens/CalcularScreen')
                        }
                    />
                </View>

                <Text style={styles.sectionTitle}>
                    Gerenciar
                </Text>

                <View style={styles.options}>
                    <CustomButton
                        title="Cadastrar Bebidas"
                        onPress={() =>
                            router.push('/screens/BebidaScreen')
                        }
                        backgroundColor={Colors.secondary}
                        textColor="#FFFFFF"
                    />

                    <CustomButton
                        title="Histórico de Drinks"
                        onPress={() =>
                            router.push('/screens/HistoricoScreen')
                        }
                        backgroundColor={Colors.text}
                        textColor="#FFFFFF"
                    />
                </View>

                <View style={styles.logout}>
                    <CustomButton
                        title="Sair da conta"
                        onPress={sair}
                        backgroundColor={Colors.danger}
                        textColor="#FFFFFF"
                    />
                </View>

            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },

    content: {
        padding: 24,
        paddingTop: 50,
    },

    welcome: {
        marginBottom: 24,
    },

    welcomeTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 8,
    },

    welcomeText: {
        fontSize: 15,
        color: Colors.textSecondary,
        lineHeight: 22,
    },

    mainCard: {
        backgroundColor: Colors.primary,
        padding: 22,
        borderRadius: 18,
        marginBottom: 30,
    },

    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 10,
    },

    cardDescription: {
        fontSize: 14,
        color: Colors.text,
        lineHeight: 21,
        marginBottom: 20,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 16,
    },

    options: {
        gap: 14,
    },

    logout: {
        marginTop: 35,
        marginBottom: 20,
    },
});
