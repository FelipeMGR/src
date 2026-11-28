import { validarIdDrink, validarTermoBusca } from '../utils/validacoesDrinkRepository.js';
import { normalizarTexto } from '../utils/texto.js';

export function criarFonteEmMemoria(drinksIniciais = []) {
    const drinks = drinksIniciais.map((drink) => ({ ...drink }));

    return {
        async listar() {
            return drinks.map((drink) => ({ ...drink }));
        },

        async buscarPorId(id) {
            const drink = drinks.find((item) => String(item.id) === String(id));
            return drink ? { ...drink } : null;
        },

        async buscarPorNome(termo) {
            const busca = normalizarTexto(termo);

            return drinks
                .filter((drink) => normalizarTexto(drink.nome).includes(busca))
                .map((drink) => ({ ...drink }));
        },
    };
}

export class DrinksRepository {
    constructor(fonteDeDados = criarFonteEmMemoria()) {
        this.fonte = fonteDeDados;
    }

    async listar() {
        return this.fonte.listar();
    }

    async buscarPorId(id) {
        validarIdDrink(id);

        return this.fonte.buscarPorId(id);
    }
    async buscarPorNome(termo) {
        const termoLimpo = validarTermoBusca(termo);

        return this.fonte.buscarPorNome(termoLimpo);
    }
}