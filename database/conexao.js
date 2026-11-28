import * as SQLite from 'expo-sqlite';
import { migrarBanco } from './migracoes.js';

export const NOME_DO_BANCO = 'drink-calculator.db';

let promessaDoBanco = null;

async function abrirBanco() {
    const db = await SQLite.openDatabaseAsync(NOME_DO_BANCO);
    await migrarBanco(db);

    return db;
}

export function obterBanco() {
    if (!promessaDoBanco) {
        promessaDoBanco = abrirBanco().catch((erro) => {
            // Se a abertura falhar, a próxima chamada tenta de novo
            promessaDoBanco = null;
            throw erro;
        });
    }

    return promessaDoBanco;
}