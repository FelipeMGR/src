import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

import { drinksRepository } from '../../../repository';
import { tratarErro } from '../../../utils/tratarErro';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';

export default function HistoricoScreen() {
    const [historico, setHistorico] = useState([]);
    const [carregando, setCarregando] = useState(true);

    // Carrega os drinks salvos (mais recentes primeiro) sempre que a tela ganha foco
    useFocusEffect(
        useCallback(() => {
            let ativo = true;

            drinksRepository
                .listar()
                .then((lista) => {
                    if (ativo) setHistorico(lista);
                })
                .catch(tratarErro)
                .finally(() => {
                    if (ativo) setCarregando(false);
                });

            return () => {
                ativo = false;
            };
        }, [])
    );

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>

                <Header
                    title="Histórico"
                    subtitle="Consulte seus drinks calculados"
                />

                <View style={styles.resumo}>
                    <Text style={styles.resumoLabel}>
                        Total de cálculos
                    </Text>

                    <Text style={styles.resumoValor}>
                        {historico.length}
                    </Text>
                </View>

                <Text style={styles.sectionTitle}>
                    Cálculos realizados
                </Text>

                {carregando ? (
                    <Text style={styles.emptyText}>
                        Carregando...
                    </Text>
                ) : historico.length === 0 ? (
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyTitle}>
                            Nenhum cálculo encontrado
                        </Text>

                        <Text style={styles.emptyText}>
                            Seus cálculos aparecerão aqui.
                        </Text>
                    </View>
                ) : (
                    historico.map((item) => (
                        <View key={item.id} style={styles.card}>
                            <View style={styles.cardInfo}>
                                <Text style={styles.drinkNome}>
                                    {item.nome}
                                </Text>

                                <Text style={styles.data}>
                                    {item.data}
                                </Text>

                                <Text style={styles.quantidade}>
                                    Quantidade: {item.quantidade} ml
                                </Text>
                            </View>

                            <View>
                                <Text style={styles.custoLabel}>
                                    Custo
                                </Text>

                                <Text style={styles.custo}>
                                    {item.custo.toLocaleString('pt-BR', {
                                        style: 'currency',
                                        currency: 'BRL'
                                    })}
                                </Text>
                            </View>
                        </View>
                    ))
                )}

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
        paddingTop: 30,
    },

    resumo: {
        backgroundColor: Colors.primary,
        padding: 22,
        borderRadius: 16,
        marginTop: 25,
        marginBottom: 30,
    },

    resumoLabel: {
        fontSize: 15,
        color: Colors.text,
    },

    resumoValor: {
        fontSize: 32,
        fontWeight: 'bold',
        color: Colors.text,
        marginTop: 5,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 15,
    },

    card: {
        backgroundColor: Colors.surface,
        padding: 18,
        borderRadius: 14,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },

    cardInfo: {
        flex: 1,
    },

    drinkNome: {
        fontSize: 17,
        fontWeight: 'bold',
        color: Colors.text,
    },

    data: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 6,
    },

    quantidade: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 5,
    },

    custoLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        textAlign: 'right',
    },

    custo: {
        fontSize: 17,
        fontWeight: 'bold',
        color: Colors.success,
        marginTop: 5,
    },

    emptyCard: {
        backgroundColor: Colors.surface,
        padding: 25,
        borderRadius: 14,
        alignItems: 'center',
    },

    emptyTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.text,
    },

    emptyText: {
        color: Colors.textSecondary,
        marginTop: 8,
        textAlign: 'center',
    },
});
