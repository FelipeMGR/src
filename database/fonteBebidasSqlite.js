export function criarFonteBebidasSqlite(obterBanco) {
    return {
        async listar() {
            const db = await obterBanco();

            return db.getAllAsync(
                `SELECT id, nome, valor, volume
                   FROM bebidas
                  ORDER BY nome COLLATE NOCASE, id`
            );
        },

        async buscarPorId(id) {
            const db = await obterBanco();

            return db.getFirstAsync(
                'SELECT id, nome, valor, volume FROM bebidas WHERE id = ?',
                [id]
            );
        },

        async inserir({ nome, valor, volume }) {
            const db = await obterBanco();

            const resultado = await db.runAsync(
                'INSERT INTO bebidas (nome, valor, volume) VALUES (?, ?, ?)',
                [nome, valor, volume]
            );

            return { id: resultado.lastInsertRowId, nome, valor, volume };
        },

       async salvarDrink({ nome, quantidade, custo, criadoEm, ingredientes }) {
            const db = await obterBanco();
            let id;

            await db.withTransactionAsync(async () => {
                const drink = await db.runAsync(
                    `INSERT INTO drinks (nome, quantidade, custo, criado_em)
                     VALUES (?, ?, ?, ?)`,
                    [nome, quantidade, custo, criadoEm]
                );

                id = drink.lastInsertRowId;

                for (const ingrediente of ingredientes) {
                    await db.runAsync(
                        `INSERT INTO drink_ingredientes
                            (drink_id, bebida_id, nome, quantidade_ml, custo_por_ml, custo)
                         VALUES (?, ?, ?, ?, ?, ?)`,
                        [
                            id,
                            ingrediente.bebidaId,
                            ingrediente.nome,
                            ingrediente.quantidadeMl,
                            ingrediente.custoPorMl,
                            ingrediente.custo,
                        ]
                    );
                }
            });

            return { id };
        },
    };
}