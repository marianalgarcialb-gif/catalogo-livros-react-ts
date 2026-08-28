# Catálogo de Livros

Aplicação desenvolvida em React com TypeScript para listar, adicionar e remover livros utilizando uma API real do CrudCrud.

## Funcionalidades

- Listagem dos livros cadastrados na API.
- Cadastro de livro com título, autor e status.
- Status disponíveis: **Lido** e **Não lido**.
- Atualização do status por meio de um toggle.
- Remoção de livros.
- Estados de carregamento, envio, remoção, sucesso e erro.
- Layout responsivo e acessível.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Axios
- CSS Modules
- CrudCrud

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone URL_DO_SEU_REPOSITORIO
   ```

2. Entre na pasta do projeto:

   ```bash
   cd catalogo-livros
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra o endereço exibido pelo Vite no navegador.

## Estrutura principal

```text
src/
├── components/
│   ├── BookForm.tsx
│   ├── BookItem.tsx
│   └── BookList.tsx
├── services/
│   └── booksApi.ts
├── types/
│   └── Book.ts
├── App.tsx
└── main.tsx
```

## Observação sobre o CrudCrud

O endpoint gratuito do CrudCrud expira após 24 horas. Quando isso acontecer, gere uma nova URL e atualize a constante `API_URL` em `src/services/booksApi.ts`.
