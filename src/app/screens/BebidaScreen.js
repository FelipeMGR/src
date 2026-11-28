import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import {
    Alert,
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

export default function BebidaScreen() {

    const [nome, setNome] = useState('');
    const [valor, setValor] = useState('');
    const [volume, setVolume] = useState('');
    const [bebidas, setBebidas] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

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

    async function cadastrarBebida() {

        if (salvando) {
            return;
        }

        setSalvando(true);

        try {
            await bebidasRepository.cadastrar({ nome, valor, volume });

            setNome('');
            setValor('');
            setVolume('');
            setBebidas(await bebidasRepository.listar());

            Alert.alert('Sucesso', 'Bebida cadastrada!');
        } catch (erro) {
            tratarErro(erro);
        } finally {
            setSalvando(false);
        }
    }

    return (

        <ScrollView style={styles.container}>

            <View style={styles.content}>

                <Header
                    title="Minhas Bebidas"
                    subtitle="Cadastre os ingredientes utilizados nos seus drinks."
                />

                <View style={styles.form}>

                    <Text style={styles.sectionTitle}>
                        Nova bebida
                    </Text>

                    <CustomInput
                        label="Nome da bebida"
                        placeholder="Ex.: Vodka"
                        value={nome}
                        onChangeText={setNome}
                    />

                    <CustomInput
                        label="Valor da garrafa (R$)"
                        placeholder="Ex.: 50,00"
                        value={valor}
                        onChangeText={setValor}
                        keyboardType="decimal-pad"
                    />

                    <CustomInput
                        label="Volume da garrafa (ml)"
                        placeholder="Ex.: 1000"
                        value={volume}
                        onChangeText={setVolume}
                        keyboardType="numeric"
                    />

                    <CustomButton
                        title="Cadastrar bebida"
                        onPress={cadastrarBebida}
                    />

                </View>

                <View style={styles.listContainer}>

                    <Text style={styles.sectionTitle}>
                        Bebidas cadastradas ({bebidas.length})
                    </Text>

                    {carregando ? (

                        <Text style={styles.emptyText}>
                            Carregando...
                        </Text>

                    ) : bebidas.length === 0 ? (

                        <Text style={styles.emptyText}>
                            Nenhuma bebida cadastrada ainda.
                        </Text>

                    ) : (

                        bebidas.map((bebida) => (

                            <View key={bebida.id} style={styles.card}>

                                <View>
                                    <Text style={styles.bebidaNome}>
                                        {bebida.nome}
                                    </Text>

                                    <Text style={styles.bebidaInfo}>
                                        {bebida.volume} ml
                                    </Text>
                                </View>

                                <Text style={styles.bebidaValor}>
                                    R$ {bebida.valor.toFixed(2).replace('.', ',')}
                                </Text>

                            </View>

                        ))

                    )}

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
        paddingTop: 30,
    },

    form: {
        backgroundColor: Colors.surface,
        padding: 18,
        borderRadius: 16,
        marginBottom: 28,
        borderWidth: 1,
        borderColor: Colors.border,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: 18,
    },

    listContainer: {
        marginBottom: 30,
    },

    emptyText: {
        color: Colors.textSecondary,
        fontSize: 14,
        textAlign: 'center',
        marginTop: 10,
    },

    card: {
        backgroundColor: Colors.surface,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },

    bebidaNome: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.text,
    },

    bebidaInfo: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginTop: 4,
    },

    bebidaValor: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.secondary,
    },

});