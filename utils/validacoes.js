export class ErroValidacao extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = 'ErroValidacao';
    }
}

export function estaVazio(campo) {
    return campo === undefined || campo === null || String(campo).trim() === '';
}

export function paraNumero(valor) {
    if (typeof valor === 'string') {
        return Number(valor.trim().replace(',', '.'));
    }

    return Number(valor);
}

export function ehPositivo(numero) {
    return Number.isFinite(numero) && numero > 0;
}