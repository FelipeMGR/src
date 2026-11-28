# Drink Calculator

Aplicativo mobile (e web) para calcular o **custo de preparo de drinks**. Você cadastra as bebidas que usa (preço e volume da garrafa), monta o drink informando quantos ml de cada bebida vão nele, e o app calcula o custo total e guarda o drink no histórico.

Feito com Expo (React Native) e SQLite, com os dados salvos no próprio aparelho.

## Funcionalidades

- **Cadastro de bebidas:** nome, valor da garrafa (R$) e volume da garrafa (ml).
- **Cálculo de drinks:** escolha as bebidas, informe os ml de cada uma e veja o custo de cada ingrediente e o total.
- **Histórico:** drinks salvos, com data, quantidade total (ml) e custo, dos mais recentes para os mais antigos.
- **Persistência local:** bebidas e drinks continuam salvos depois de fechar o app.

> A tela de login é apenas visual: ela confere se e-mail e senha foram preenchidos e se o e-mail tem `@`, mas não existe autenticação real nem conta de usuário.

## Tecnologias

| Item | Versão |
|---|---|
| Expo SDK | 58 |
| React Native | 0.88 |
| React | 19.3 |
| Expo Router (rotas por arquivo) | 58 |
| expo-sqlite (banco SQLite) | 58 |
| TypeScript (configuração) / JavaScript (telas e regras) | 6 / ES2020+ |

## Pré-requisitos

- **Node.js 22.13 ou mais novo** (ou 24.3+). Confira com `node -v`.
- **npm**.
- Para testar no celular: o app **Expo Go**, atualizado para o SDK 58 (Android ou iOS).
- Opcional: Docker.

## Como rodar

```bash
git clone https://github.com/FelipeMGR/src.git
cd src
npm install
npx expo start
```

No terminal do Expo:

- **Celular:** escaneie o QR code com o Expo Go. O celular e o computador precisam estar na mesma rede Wi-Fi.
- **Navegador:** pressione `w` ou abra `http://localhost:8081`.
- **Emulador Android:** pressione `a` (precisa do Android Studio configurado).

Scripts disponíveis: `npm start`, `npm run android`, `npm run ios`, `npm run web` e `npm run lint`.

### Rodando com Docker

A imagem sobe o servidor de desenvolvimento (Metro) na porta 8081. O SQLite roda dentro do app, não no container, então não há volume nem porta de banco para configurar.

```bash
docker build -f dockerfile -t drink-calculator .

docker run --rm -it -p 8081:8081 \
  -e REACT_NATIVE_PACKAGER_HOSTNAME=<IP_DA_SUA_MAQUINA> \
  drink-calculator
```

- Navegador: `http://localhost:8081`.
- Celular (Expo Go): `exp://<IP_DA_SUA_MAQUINA>:8081`.

`IP_DA_SUA_MAQUINA` é o IP do computador na rede local, e não o do container. Sem essa variável o Expo anuncia o IP interno do container e o celular não consegue conectar. Os comandos para editar o código com a imagem rodando estão nos comentários do `dockerfile`.

## Estrutura do projeto

```
.
├── src/
│   ├── app/                  Rotas (Expo Router)
│   │   ├── _layout.tsx         Navegação (Stack) e opções de cada tela
│   │   ├── index.tsx           Entrada: tela de login
│   │   └── screens/            Login, Home, Cadastro de bebidas, Calcular, Histórico
│   ├── components/           CustomButton, CustomInput, Header, DrinkCard
│   ├── constants/Colors.js   Paleta de cores
│   └── utils/tratarErro.js   Exibe erros de validação e falhas inesperadas
├── repository/               Regras de negócio (cadastro, cálculo, consultas)
│   ├── BebidaRepository.js     Classe BebidasRepository
│   ├── DrinkRepository.js      Classe DrinksRepository
│   └── index.js                Liga cada repositório ao SQLite (as telas importam daqui)
├── database/                 Acesso ao SQLite
│   ├── conexao.js              Abre o banco uma vez e aplica as migrações
│   ├── migracoes.js            Tabelas e controle de versão do banco
│   ├── fonteBebidasSqlite.js   Consultas SQL das bebidas e gravação do drink
│   └── fonteDrinksSqlite.js    Consultas SQL de leitura dos drinks
├── utils/                    Validações e funções de texto
│   ├── validacoes.js                 ErroValidacao e auxiliares comuns
│   ├── validacoesBebidaRepository.js Regras do BebidasRepository
│   ├── validacoesDrinkRepository.js  Regras do DrinksRepository
│   └── texto.js                      Normalização de texto (busca sem acento)
├── metro.config.js           Suporte do SQLite na versão web (.wasm e cabeçalhos)
├── dockerfile                Ambiente de desenvolvimento em container
└── app.json                  Configuração do Expo
```

> Parte dos arquivos em `src/components`, `src/hooks` e `src/app/explore.tsx` veio do template do Expo e não é usada pelo app. A pasta `src/context` ficou sem uso depois da integração com o banco e pode ser removida.

## Arquitetura

O app é dividido em camadas, e cada uma só conhece a seguinte:

```
Telas (src/app/screens)
   │  importam { bebidasRepository, drinksRepository } de repository/
   ▼
Repositórios (repository/)        regras de negócio + validações (utils/)
   │  recebem uma "fonte de dados" no construtor
   ▼
Fontes de dados (database/fonte*Sqlite.js)     consultas SQL
   │
   ▼
Conexão (database/conexao.js)  ->  arquivo SQLite "drink-calculator.db"
```

Os repositórios não conhecem o banco: eles recebem um objeto com os métodos de leitura e gravação. Por isso é possível trocar o SQLite (ou usar uma fonte em memória, como nos testes) mexendo só em `repository/index.js` e em `database/`.

### BebidasRepository

Responsável por cadastrar bebidas, calcular e gravar drinks.

| Método | O que faz |
|---|---|
| `cadastrar({ nome, valor, volume })` | Valida e cadastra uma bebida. Aceita número ou texto com vírgula (`"50,00"`). |
| `listar()` | Todas as bebidas, em ordem alfabética. |
| `buscarPorId(id)` | Uma bebida, ou `null` se não existir. |
| `calcularDrink({ nome, ingredientes })` | Calcula o custo, sem gravar nada. |
| `salvarDrink({ nome, ingredientes })` | Refaz o cálculo e grava o drink com os ingredientes. O nome é obrigatório. |

`ingredientes` é uma lista de `{ bebidaId, quantidadeMl }`.

### DrinksRepository

Só consulta drinks já salvos. Não grava, não altera e não calcula.

| Método | O que faz |
|---|---|
| `listar()` | Todos os drinks, do mais recente para o mais antigo. |
| `buscarPorId(id)` | Um drink com a lista de ingredientes, ou `null`. |
| `buscarPorNome(termo)` | Busca parcial, sem diferenciar maiúsculas nem acentos. |

### Regras de cálculo

- Custo por ml = valor da garrafa ÷ volume da garrafa.
- Custo do ingrediente = custo por ml × ml utilizados.
- A quantidade precisa ser maior que zero e não pode passar do volume da garrafa.
- O total é a soma dos custos sem arredondar, arredondada para centavos no final. Por isso pode diferir em 1 centavo da soma das linhas já arredondadas.

Exemplo: 50 ml de uma vodka de R$ 50,00 / 1000 ml custam R$ 2,50. Somados a 100 ml de um xarope de R$ 12,00 / 500 ml (R$ 2,40), o drink de 150 ml custa **R$ 4,90**.

### Validações

Ficam em `utils/`, um arquivo por repositório, e lançam `ErroValidacao` com a mensagem que a tela mostra ao usuário. Qualquer outro erro (por exemplo, falha no banco) é tratado como erro inesperado pelo `tratarErro`.

## Banco de dados

SQLite, com arquivo `drink-calculator.db` guardado no aparelho (no navegador, o banco roda em WebAssembly). A estrutura é criada automaticamente na primeira abertura, e a versão fica guardada no próprio banco (`PRAGMA user_version`).

| Tabela | Conteúdo |
|---|---|
| `bebidas` | `id`, `nome`, `valor` (R$ da garrafa), `volume` (ml da garrafa) |
| `drinks` | `id`, `nome`, `quantidade` (ml total), `custo` (R$ total), `criado_em` (ISO 8601) |
| `drink_ingredientes` | `drink_id`, `bebida_id`, `nome`, `quantidade_ml`, `custo_por_ml`, `custo` |

Os ingredientes guardam uma "foto" do cálculo (nome e custos da época), então o histórico não muda se o preço de uma bebida mudar. Se uma bebida for apagada do banco, o ingrediente continua no histórico, sem o vínculo com ela.

**Para mudar a estrutura do banco**, acrescente uma nova migração ao fim da lista em `database/migracoes.js`. Não edite migrações que já foram usadas.

## Problemas comuns

- **`Unable to resolve module ...`:** o Metro diferencia maiúsculas de minúsculas e o nome exato do arquivo (`BebidaRepository.js`, sem o "s"). Confira o nome e reinicie com `npx expo start --clear`.
- **`... is not a function` / `undefined` ao chamar `listar` ou `cadastrar`:** as telas devem importar da **pasta** `repository` (`import { bebidasRepository } from '../../../repository'`), e não do arquivo da classe.
- **Web: o banco não abre:** abra por `http://localhost:8081`. O SQLite da web precisa de `SharedArrayBuffer`, que o navegador só libera em contexto seguro, o que não vale para `http://<IP>:8081`.
- **Web: os avisos (`Alert`) não aparecem:** o `Alert` do React Native não mostra nada no navegador. No celular ele funciona normalmente.
- **Expo Go diz que a versão é incompatível:** atualize o Expo Go para a versão do SDK 58.
- **O celular não conecta:** confira se está na mesma rede Wi-Fi do computador. Com Docker, defina `REACT_NATIVE_PACKAGER_HOSTNAME`.

## Testes

Ainda não há testes automatizados no repositório.

## Licença

[MIT](LICENSE)

