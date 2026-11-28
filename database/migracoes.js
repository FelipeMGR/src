const MIGRACOES = [
    `
    CREATE TABLE bebidas (
        id      INTEGER PRIMARY KEY AUTOINCREMENT,
        nome    TEXT NOT NULL,
        valor   REAL NOT NULL CHECK (valor > 0),    -- preço da garrafa (R$)
        volume  REAL NOT NULL CHECK (volume > 0)    -- volume da garrafa (ml)
    );

    CREATE TABLE drinks (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        nome        TEXT NOT NULL,
        quantidade  REAL NOT NULL,                  -- total do drink (ml)
        custo       REAL NOT NULL,                  -- custo total (R$)
        criado_em   TEXT NOT NULL                   -- data/hora em ISO 8601
    );

    CREATE TABLE drink_ingredientes (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        drink_id      INTEGER NOT NULL REFERENCES drinks(id) ON DELETE CASCADE,
        bebida_id     INTEGER REFERENCES bebidas(id) ON DELETE SET NULL,
        nome          TEXT NOT NULL,
        quantidade_ml REAL NOT NULL,
        custo_por_ml  REAL NOT NULL,
        custo         REAL NOT NULL
    );

    CREATE INDEX idx_drinks_criado_em ON drinks (criado_em);
    CREATE INDEX idx_ingredientes_drink ON drink_ingredientes (drink_id);
    `,
];

export const VERSAO_DO_BANCO = MIGRACOES.length;

export async function migrarBanco(db) {
    // Configurações da conexão
    await db.execAsync('PRAGMA journal_mode = WAL;');
    await db.execAsync('PRAGMA foreign_keys = ON;');

    const linha = await db.getFirstAsync('PRAGMA user_version');
    const versaoAtual = linha?.user_version ?? 0;

    for (let versao = versaoAtual; versao < MIGRACOES.length; versao++) {
        await db.withTransactionAsync(async () => {
            await db.execAsync(MIGRACOES[versao]);
            await db.execAsync(`PRAGMA user_version = ${versao + 1}`);
        });
    }
}