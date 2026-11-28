import { normalizarTexto } from '../utils/texto.js';

const COLUNAS = 'id, nome, quantidade, custo, criado_em AS criadoEm';

function montarDrink(linha) {
    return {
        id: linha.id,
        nome: linha.nome,
        data: new Date(linha.criadoEm).toLocaleDateString('pt-BR'),
        criadoEm: linha.criadoEm,
        quantidade: linha.quantidade,
        custo: linha.custo,
    };
}

export function criarFonteDrinksSqlite(obterBanco) {
    async function listarTodos() {
        const db = await obterBanco();

        const linhas = await db.getAllAsync(
            `SELECT ${COLUNAS} FROM drinks ORDER BY criado_em DESC, id DESC`
        );

        return linhas.map(montarDrink);
    }

    return {
        listar: listarTodos,

        async buscarPorId(id) {
            const db = await obterBanco();

            const linha = await db.getFirstAsync(
                `SELECT ${COLUNAS} FROM drinks WHERE id = ?`,
                [id]
            );

            if (!linha) {
                return null;
            }

            const ingredientes = await db.getAllAsync(
                `SELECT bebida_id     AS bebidaId,
                        nome,
                        quantidade_ml AS quantidadeMl,
                        custo_por_ml  AS custoPorMl,
                        custo
                   FROM drink_ingredientes
                  WHERE drink_id = ?
                  ORDER BY id`,
                [linha.id]
            );

            return { ...montarDrink(linha), ingredientes };
        },

        async buscarPorNome(termo) {
            const busca = normalizarTexto(termo);
            const drinks = await listarTodos();

            return drinks.filter((drink) =>
                normalizarTexto(drink.nome).includes(busca)
            );
        },
    };
}