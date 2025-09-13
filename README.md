# 🏗️ Depósito Barra – CRUD

Sistema fullstack (React + Express + PostgreSQL) para gerenciamento de **depósito de materiais de construção**, desenvolvido como exercício prático de estágio.

---

## 📌 Visão Geral

Este projeto foi construído em **duas camadas**:

- **Backend (Express + Node.js + PostgreSQL)**

  - Autenticação via **JWT**
  - CRUD completo para:
    - Produtos
    - Categorias
    - Fornecedores
  - Controle de estoque (entradas e saídas)
  - Middleware de autenticação

- **Frontend (React + Vite + Styled Components + React-Bootstrap)**
  - Login
  - Dashboard com resumo de produtos e movimentações
  - Telas de CRUD (Produtos, Categorias, Fornecedores)
  - Estilização consistente (Montserrat, azul institucional)

---

## 🗂️ Estrutura de Pastas

```
projetoCrud/
├── backend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── controllers/    # lógica das rotas
│   │   │   ├── repositories/   # comunicação com o banco
│   │   │   ├── model/          # modelos (classes simples)
│   │   │   ├── routes.js       # rotas principais
│   │   │   └── utils/          # requireAuth, etc.
│   │   └── config/
│   │   └── database/connection.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── pages/            # telas: Login, Dashboard, Produtos, etc.
    │   ├── services/api/     # axios + services
    │   ├── shared/components/ # Header, layouts
    │   └── main.jsx
    ├── package.json
    └── .env
```

---

### 📋 Pré-requisitos

- Node.js v22+
- PostgreSQL 15+
- npm (ou yarn) instalado

---

## ▶️ Como Instalar e Executar o Projeto

### 🔽 Clone o projeto

```bash
git clone [https://github.com/seu-usuario/deposto-crud.git](https://github.com/seu-usuario/deposito-crud.git)
cd deposito-crud
```

### ⚙️ Backend

```bash
# Entre na pasta backend
cd backend

# Instale as dependências
npm install

# Configure as variáveis de ambiente
# Crie e edite o arquivo .env com suas credenciais do banco
# Exemplo:
# DATABASE_URL=postgres://postgres:SUA_SENHA@localhost:5432/depositodb
# JWT_SECRET=supersegredo
# PORT=3001

# Rode o servidor
npm run dev
```

O backend ficará disponível em:
👉 `http://localhost:3001/api`

### 💻 Frontend

```bash
# Em outra aba do terminal, volte para a raiz e entre no frontend
cd ../frontend

# Instale as dependências
npm install

# Configure o arquivo .env
# Exemplo:
# VITE_API_URL=http://localhost:3001/api

# Rode o servidor
npm run dev
```

O frontend ficará disponível em:
👉 `http://localhost:5173`

---

### 🗄️ Banco de Dados

Crie o banco no PostgreSQL (via pgAdmin ou CLI):

```sql
CREATE DATABASE depositodb;
```

As tabelas (`users`, `products`, `categories`, `suppliers`, `stock_movements`) serão gerenciadas pelos scripts SQL já definidos no projeto.

### 🔑 Teste de Autenticação

Faça login via Postman/Insomnia:

```http
POST /api/auth/login
Content-Type: application/json

{
    "email": "admin@local",
    "password": "123456"
}
```

Copie o `token` retornado.

Inclua-o nos cabeçalhos (`Headers`) das próximas requisições:

```makefile
Authorization: Bearer <token>
```

---

## 🔑 Autenticação

O login gera um token **JWT** que é salvo no `localStorage` do navegador.

Um middleware (`requireAuth.js`) é utilizado para proteger as rotas privadas da API, garantindo que apenas usuários autenticados possam acessá-las.

**Teste via Postman/Insomnia:**
Faça uma requisição `POST /api/auth/login` para obter o token de acesso.

```http
POST /api/auth/login

{
  "email": "seu-email@teste.com",
  "password": "sua-senha"
}
```

Para as requisições seguintes, inclua o token no header `Authorization`:
`Authorization: Bearer <seu-token-jwt>`

---

## 🧪 Testes com Postman/Insomnia

### Auth – Login

- `POST /api/auth/login` → retorna `{ token }`.
  - _Dica: Use um script no Postman para salvar o token em uma variável de ambiente `{{token}}`._

### Categorias

- `POST /api/categories`
  - Body: `{ "name": "Elétrica" }`
- `GET /api/categories`
- `DELETE /api/categories/:id`
  - _Nota: Se tentar criar uma categoria duplicada, a API retornará `409 Conflict`._

### Produtos

- `POST /api/products`
  - Body: `{ "name", "sku", "unit", "base_price", "stock_qty", "min_stock", "category_id", "supplier_id" }`
- `GET /api/products` ou `GET /api/products?search=sku_ou_nome`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
  - _Nota: A busca funciona tanto pelo nome quanto pelo SKU do produto._

### Fornecedores

- `POST /api/suppliers`
  - Body: `{ "name", "cnpj", "email", "phone", "contact_name", "address", "number", "city", "state", "zip" }`
- `GET /api/suppliers`
- `PUT /api/suppliers/:id`
- `DELETE /api/suppliers/:id`

---

## 📘 Padrão de Commits

Este projeto adota o padrão **Conventional Commits** para manter o histórico de versões organizado e legível.

**Formato:**

```
tipo(escopo): descrição curta
```

### Tipos principais

| Tipo   | Descrição                                      |
| :----- | :--------------------------------------------- |
| `feat` | Adiciona uma nova funcionalidade ao código.    |
| `fix`  | Corrige um bug em produção ou desenvolvimento. |

### Tipos complementares

| Tipo       | Descrição                                                  |
| :--------- | :--------------------------------------------------------- |
| `docs`     | Realiza mudanças apenas na documentação.                   |
| `style`    | Ajustes de estilo e formatação (sem impacto na lógica).    |
| `refactor` | Refatoração de código sem alterar o comportamento externo. |
| `test`     | Adição ou modificação de testes.                           |
| `chore`    | Tarefas de manutenção que não afetam o código em produção. |
| `perf`     | Otimizações de performance.                                |
| `build`    | Alterações que afetam o sistema de build ou dependências.  |
| `ci`       | Alterações nos arquivos e scripts de CI/CD.                |
| `revert`   | Reverte um commit anterior.                                |

**Exemplos:**

```bash
feat(products): add search by SKU
fix(categories): handle duplicate name with 409 response
chore(deps): update eslint version
```

---

## ✨ Principais Funcionalidades

- 🔑 **Autenticação**

  - Login de usuário com JWT
  - Middleware `requireAuth` protegendo rotas privadas

- 📊 **Dashboard**

  - Resumo inicial de produtos e movimentações de estoque
  - Navegação rápida para as principais seções

- 📦 **Produtos**

  - Cadastro de produtos com:
    - Nome, SKU, unidade, preço base
    - Quantidade em estoque e estoque mínimo
    - Categoria e fornecedor vinculados
  - Edição, exclusão e movimentação de estoque (entrada/saída)
  - Busca por **nome** ou **SKU**

- 🗂️ **Categorias**

  - Cadastro de categorias (campo único: nome)
  - Listagem de categorias existentes
  - Exclusão de categorias
  - Tratamento de duplicidade (retorna `409 Conflict` se já existir)

- 🏢 **Fornecedores**
  - Cadastro de fornecedores com:
    - Nome, CNPJ, e-mail, telefone
    - Nome do contato
    - Endereço completo (rua, número, cidade, estado, CEP)
  - Edição e exclusão de fornecedores
  - Listagem de fornecedores existentes

---

## 👨‍💻 Autor

### Gabriel Porto

Projeto desenvolvido como exercício de estágio para demonstrar habilidades em desenvolvimento fullstack.

**Stack:** Node.js, Express, PostgreSQL, React, Vite, Styled Components.
