import {
    validarBebidaEncontrada,
    validarBebidaSelecionada,
    validarCadastroBebida,
    validarIngredientes,
    validarNomeDrink,
    validarQuantidadeDentroDoVolume,
    validarQuantidadeMl,
} from '../utils/validacoesBebidaRepository.js';

function arredondar(numero) {
    return Math.round((numero + Number.EPSILON) * 100) / 100;
}

export function calcularCustoPorMl(valor, volume) {
    return valor / volume;
}

export function calcularCustoIngrediente(bebida, quantidadeMl) {
    return calcularCustoPorMl(bebida.valor, bebida.volume) * quantidadeMl;
}

export function criarFonteEmMemoria() {
    const bebidas = [];
    const drinks = [];
    let proximoId = 1;
    let proximoIdDrink = 1;

    return {
        async listar() {
            return bebidas.map((bebida) => ({ ...bebida }));
        },

        async buscarPorId(id) {
            const bebida = bebidas.find((item) => item.id === String(id));
            return bebida ? { ...bebida } : null;
        },

        async inserir(dados) {
            const bebida = { id: String(proximoId++), ...dados };
            bebidas.push(bebida);
            return { ...bebida };
        },

        async salvarDrink(drink) {
            const id = String(proximoIdDrink++);
            drinks.push({ id, ...drink });
            return { id };
        },
    };
}

export class BebidasRepository {
    constructor(fonteDeDados = criarFonteEmMemoria()) {
        this.fonte = fonteDeDados;
    }

    async cadastrar(dados) {
        const bebida = validarCadastroBebida(dados);

        return this.fonte.inserir(bebida);
    }

    async listar() {
        return this.fonte.listar();
    }

    async buscarPorId(id) {
        return this.fonte.buscarPorId(id);
    }

    async calcularDrink({ nome = '', ingredientes } = {}) {
        validarIngredientes(ingredientes);

        const itens = [];
        let custoTotal = 0;
        let quantidadeTotalMl = 0;

        for (const ingrediente of ingredientes) {
            validarBebidaSelecionada(ingrediente?.bebidaId);

            const quantidadeMl = validarQuantidadeMl(ingrediente.quantidadeMl);

            const bebida = await this.fonte.buscarPorId(ingrediente.bebidaId);

            validarBebidaEncontrada(bebida);
            validarQuantidadeDentroDoVolume(quantidadeMl, bebida);

            const custo = calcularCustoIngrediente(bebida, quantidadeMl);

            custoTotal += custo;
            quantidadeTotalMl += quantidadeMl;

            itens.push({
                bebidaId: bebida.id,
                nome: bebida.nome,
                quantidadeMl,
                custoPorMl: calcularCustoPorMl(bebida.valor, bebida.volume),
                custo: arredondar(custo),
            });
        }

        return {
            nome: String(nome).trim(),
            ingredientes: itens,
            quantidadeTotalMl: arredondar(quantidadeTotalMl),
            custoTotal: arredondar(custoTotal),
        };
    }

async salvarDrink({ nome = '', ingredientes } = {}) {
        validarNomeDrink(nome);

        const calculo = await this.calcularDrink({ nome, ingredientes });
        const criadoEm = new Date().toISOString();

        const { id } = await this.fonte.salvarDrink({
            nome: calculo.nome,
            quantidade: calculo.quantidadeTotalMl,
            custo: calculo.custoTotal,
            criadoEm,
            ingredientes: calculo.ingredientes,
        });

        return { id, criadoEm, ...calculo };
    }
}