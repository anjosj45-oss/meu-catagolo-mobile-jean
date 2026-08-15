# Catálogo Interativo Mobile

Aplicativo mobile desenvolvido em **React Native** com **Expo**, como trabalho
da disciplina **Programação Mobile** — UNIFECAF.

O app simula um catálogo de e-commerce com login, listagem de produtos
separada por categorias (masculino/feminino) e tela de detalhes, consumindo
uma API REST real ([dummyjson.com](https://dummyjson.com)).

## Funcionalidades

- **Login** com validação de campos (e-mail e senha obrigatórios)
- **Listagem de produtos por abas** (Masculino / Feminino), consumindo a API
  via Axios
- **Tela de detalhes** do produto (imagem, nome, descrição, preço e desconto)
- **Logout**, limpando os dados do usuário armazenados no Redux
- Tratamento de estados de carregamento (`ActivityIndicator`) e de erros nas
  requisições

## Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| [React Native](https://reactnative.dev/) | Base do aplicativo |
| [Expo](https://expo.dev/) | Ambiente de desenvolvimento e build |
| [Axios](https://axios-http.com/) | Requisições HTTP para a API |
| [React Navigation](https://reactnavigation.org/) (native-stack) | Navegação entre as telas de Login, Lista e Detalhes |
| [Redux Toolkit](https://redux-toolkit.js.org/) | Gerenciamento do estado de autenticação (login/logout) |

## API utilizada

[dummyjson.com](https://dummyjson.com/docs) — API pública de testes com
dados fictícios de produtos.

- Listagem por categoria: `GET /products/category/{categoria}`
- Detalhes do produto: `GET /products/{id}`

Categorias usadas no app:
- **Masculino**: `mens-shirts`, `mens-shoes`, `mens-watches`
- **Feminino**: `womens-bags`, `womens-dresses`, `womens-jewellery`, `womens-shoes`, `womens-watches`

## Estrutura do projeto

```
meu-catalogo-mobile/
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src/
    ├── screens/
    │   ├── LoginScreen.js
    │   ├── ProductListScreen.js
    │   └── ProductDetailsScreen.js
    ├── services/
    │   └── api.js
    └── store/
        ├── authSlice.js
        └── store.js
```

## Como rodar o projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado
- App **Expo Go** instalado no celular (Android/iOS) — ou um emulador Android/iOS configurado

### Passos

```bash
# 1. Clonar o repositório
git clone <URL-DO-SEU-REPOSITORIO>
cd meu-catalogo-mobile

# 2. Instalar as dependências
npm install

# 3. Rodar o projeto
npx expo start
```

Depois do último comando, um QR code aparece no terminal:
- **Celular**: abra o Expo Go e escaneie o QR code
- **Emulador Android**: pressione `a` no terminal
- **Emulador iOS**: pressione `i` no terminal
- **Navegador**: pressione `w` no terminal

## Prints do aplicativo

| Login | Lista de Produtos | Detalhes do Produto |
|---|---|---|
| _(inserir print)_ | _(inserir print)_ | _(inserir print)_ |

## Autor

Trabalho desenvolvido para a disciplina de Programação Mobile — UNIFECAF.