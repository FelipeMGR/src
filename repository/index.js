// repository/index.js
//
// Ponto único onde os repositórios são ligados ao banco SQLite.
// As telas devem importar daqui:
//
//   import { bebidasRepository, drinksRepository } from '../../../repository';
//
// Cada repositório recebe a sua fonte de dados (database/); trocar o banco
// no futuro significa mexer só neste arquivo e na pasta database/.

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
