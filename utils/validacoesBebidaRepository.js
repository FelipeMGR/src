import { ehPositivo, ErroValidacao, estaVazio, paraNumero } from './validacoes.js';

export function validarCadastroBebida({ nome, valor, volume } = {}) {
    if (estaVazio(nome) || estaVazio(valor) || estaVazio(volume)) {
        throw new ErroValidacao('Preencha todos os campos!');
    }

    const valorNumero = paraNumero(valor);
    const volumeNumero = paraNumero(volume);

    if (!ehPositivo(valorNumero) || !ehPositivo(volumeNumero)) {
        throw new ErroValidacao('Informe valores válidos!');
    }

    return {
        nome: String(nome).trim(),
        valor: valorNumero,
        volume: volumeNumero,
    };
}

export function validarIngredientes(ingredientes) {
    if (!Array.isArray(ingredientes) || ingredientes.length === 0) {
        throw new ErroValidacao('Adicione ao menos um ingrediente.');
    }
}

export function validarBebidaSelecionada(bebidaId) {
    if (estaVazio(bebidaId)) {
        throw new ErroValidacao('Selecione uma bebida.');
    }
}

export function validarBebidaEncontrada(bebida) {
    if (!bebida) {
        throw new ErroValidacao('Bebida não encontrada.');
    }
}

export function validarQuantidadeMl(quantidade) {
    const quantidadeMl = paraNumero(quantidade);

    if (!ehPositivo(quantidadeMl)) {
        throw new ErroValidacao('Informe uma quantidade válida em ml.');
    }

    return quantidadeMl;
}

export function validarQuantidadeDentroDoVolume(quantidadeMl, bebida) {
    if (quantidadeMl > bebida.volume) {
        throw new ErroValidacao(
            'A quantidade utilizada não pode ser maior que o volume da garrafa.'
        );
    }
}

export function validarNomeDrink(nome) {
    if (estaVazio(nome)) {
        throw new ErroValidacao('Informe o nome do drink.');
    }
}