import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

import { bebidasRepository } from '../../../repository';
import { tratarErro } from '../../../utils/tratarErro';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import Header from '../../components/Header';
import Colors from '../../constants/Colors';

export default function CalcularScreen() {
    const [bebidas, setBebidas] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const [nomeDrink, setNomeDrink] = useState('');
    const [bebidaSelecionada, setBebidaSelecionada] = useState(null);
    const [quantidade, setQuantidade] = useState('');
    const [ingredientes, setIngredientes] = useState([]);
    const [total, setTotal] = useState(0);

    useFocusEffect(
        useCallback(() => {
            let ativo = true;

            bebidasRepository
                .listar()
                .then((lista) => {
                    if (ativo) setBebidas(lista);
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

    async function recalcular(lista) {
        if (lista.length === 0) {
            setIngredientes([]);
            setTotal(0);
            return;
        }

        const calculo = await bebidasRepository.calcularDrink({
            ingredientes: lista.map(({ bebidaId, quantidadeMl }) => ({
                bebidaId,
                quantidadeMl
            }))
        });

        setIngredientes(
            calculo.ingredientes.map((ingrediente, indice) => ({
                ...ingrediente,
                id: lista[indice].id
            }))
        );
        setTotal(calculo.custoTotal);
    }

    async function adicionarIngrediente() {
        try {
            await recalcular([
                ...ingredientes,
                {
                    id: Date.now().toString() + Math.random().toString(),
                    bebidaId: bebidaSelecionada?.id,
                    quantidadeMl: quantidade
                }
            ]);

            setBebidaSelecionada(null);
            setQuantidade('');
        } catch (erro) {
            tratarErro(erro);
        }
    }

    async function removerIngrediente(id) {
        try {
            await recalcular(
                ingredientes.filter((ingrediente) => ingrediente.id !== id)
            );
        } catch (erro) {
            tratarErro(erro);
        }
    }

    async function salvarDrink() {
        if (salvando) {
            return;
        }

        setSalvando(true);

        try {
            await bebidasRepository.salvarDrink({
                nome: nomeDrink,
                ingredientes: ingredientes.map(({ bebidaId, quantidadeMl }) => ({
                    bebidaId,
                    quantidadeMl
                }))
            });

            setNomeDrink('');
            setBebidaSelecionada(null);
            setQuantidade('');
            setIngredientes([]);
            setTotal(0);

            Alert.alert('Sucesso', 'Drink salvo no histórico!');
        } catch (erro) {
            tratarErro(erro);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <ScrollView style={styles.container}>
            <Header
                title="Calcular Drink"
                subtitle="Monte seu drink e descubra o custo total"
            />

            <Text style={styles.sectionTitle}>1. Nome do drink</Text>

            <CustomInput
                label="Nome do drink"
                placeholder="Ex: Caipirinha"
                value={nomeDrink}
                onChangeText={setNomeDrink}
            />

            <Text style={styles.sectionTitle}>2. Selecione uma bebida</Text>

            {carregando ? (
                <Text style={styles.emptyText}>
                    Carregando...
                </Text>
            ) : bebidas.length === 0 ? (
                <Text style={styles.emptyText}>
                    Nenhuma bebida cadastrada. Cadastre uma bebida primeiro.
                </Text>
            ) : (
                bebidas.map((bebida) => (
                    <Pressable
                        key={bebida.id}
                        style={[
                            styles.bebidaCard,
                            bebidaSelecionada?.id === bebida.id &&
                                styles.bebidaSelecionada
                        ]}
                        onPress={() => setBebidaSelecionada(bebida)}
                    >
                        <Text style={styles.bebidaNome}>
                            {bebida.nome}
                        </Text>

                        <Text style={styles.bebidaInfo}>
                            R$ {bebida.valor.toFixed(2)} • {bebida.volume} ml
                        </Text>
                    </Pressable>
                ))
            )}

            <Text style={styles.sectionTitle}>3. Quantidade utilizada </Text>

            <CustomInput
                label="Quantidade (ml)"
                placeholder="Ex: 50"
                value={quantidade}
                onChangeText={setQuantidade}
                keyboardType="decimal-pad"
            />

            <CustomButton
                title="Adicionar ingrediente"
                onPress={adicionarIngrediente}
            />

            <Text style={styles.sectionTitle}>
                4. Ingredientes do drink
            </Text>

            {ingredientes.length === 0 ? (
                <Text style={styles.emptyText}>
                    Nenhum ingrediente adicionado ainda.
                </Text>
            ) : (
                ingredientes.map((ingrediente) => (
                    <View key={ingrediente.id} style={styles.ingredienteCard}>
                        <View style={styles.ingredienteInfo}>
                            <Text style={styles.bebidaNome}>
                                {ingrediente.nome}
                            </Text>

                            <Text style={styles.bebidaInfo}>
                                {ingrediente.quantidadeMl} ml
                            </Text>

                            <Text style={styles.custoIngrediente}>
                                {ingrediente.custo.toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL'
                                })}
                            </Text>
                        </View>

                        <Pressable
                            onPress={() => removerIngrediente(ingrediente.id)}
                        >
                            <Text style={styles.removerTexto}>
                                Remover
                            </Text>
                        </Pressable>
                    </View>
                ))
            )}

            {ingredientes.length > 0 && (
                <View style={styles.resultadoCard}>
                    <Text style={styles.resultadoLabel}>
                        Custo total do drink
                    </Text>

                    <Text style={styles.resultadoValor}>
                        {total.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}
                    </Text>
                </View>
            )}

            {ingredientes.length > 0 && (
                <View style={styles.salvarContainer}>
                    <CustomButton
                        title={
                            salvando
                                ? 'Salvando...'
                                : 'Salvar drink no histórico'
                        }
                        onPress={salvarDrink}
                    />
                </View>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        padding: 20
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
        marginTop: 25,
        marginBottom: 12
    },
    emptyText: {
        color: Colors.textSecondary,
        marginBottom: 15
    },
    bebidaCard: {
        backgroundColor: Colors.surface,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 10
    },
    bebidaSelecionada: {
        borderColor: Colors.secondary,
        borderWidth: 2,
        backgroundColor: '#FFF1C2'
    },
    bebidaNome: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.text
    },
    bebidaInfo: {
        color: Colors.textSecondary,
        marginTop: 5
    },
    ingredienteCard: {
        backgroundColor: Colors.surface,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    ingredienteInfo: {
        flex: 1
    },
    custoIngrediente: {
        color: Colors.success,
        fontWeight: 'bold',
        marginTop: 5
    },
    removerTexto: {
        color: Colors.danger,
        fontWeight: 'bold',
        padding: 8
    },
    resultadoCard: {
        backgroundColor: Colors.surface,
        padding: 20,
        borderRadius: 12,
        marginTop: 25,
        marginBottom: 30,
        alignItems: 'center'
    },
    resultadoLabel: {
        fontSize: 15,
        color: Colors.textSecondary
    },
    resultadoValor: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.success,
        marginTop: 8
    },
    salvarContainer: {
        marginBottom: 30
    }
});
