import { Alert } from 'react-native';

import { ErroValidacao } from './validacoes';

export default function tratarErro(erro) {
    if (erro instanceof ErroValidacao) {
        Alert.alert('Atenção', erro.message);
        return;
    }

    console.error(erro);
    Alert.alert('Erro', 'Algo deu errado. Tente novamente.');
}
