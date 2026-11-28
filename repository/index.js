import { obterBanco } from '../database/conexao.js';
import { criarFonteBebidasSqlite } from '../database/fonteBebidasSqlite.js';
import { criarFonteDrinksSqlite } from '../database/fonteDrinksSqlite.js';
import { BebidasRepository } from './BebidaRepository.js';
import { DrinksRepository } from './DrinkRepository.js';

export const bebidasRepository = new BebidasRepository(
    criarFonteBebidasSqlite(obterBanco)
);

export const drinksRepository = new DrinksRepository(
    criarFonteDrinksSqlite(obterBanco)
);

// Os tipos de erro também ficam acessíveis aqui, para as telas tratarem
// "dado inválido" (Alert de atenção) separado de falhas inesperadas.
export { ErroValidacao } from '../utils/validacoes.js';
