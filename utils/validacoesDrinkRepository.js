import { ErroValidacao, estaVazio } from './validacoes.js';

export function validarIdDrink(id) {
    if (estaVazio(id)) {
        throw new ErroValidacao('Informe o drink que deseja consultar.');
    }
}

export function validarTermoBusca(termo) {
    if (estaVazio(termo)) {
        throw new ErroValidacao('Informe o nome do drink para buscar.');
    }

    return String(termo).trim();
}