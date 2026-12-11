# Documentação da API – AdotaPet

## 1. Sobre a API

A API de animais do AdotaPet permite cadastrar, consultar, atualizar e excluir animais disponíveis para adoção.

O serviço foi desenvolvido utilizando Node.js e Express.

**Endereço base:**

`http://localhost:3001`

## 2. Rotas disponíveis

| Método | Rota | Descrição |
|---|---|---|
| GET | `/health` | Verifica se o serviço está funcionando. |
| GET | `/animais` | Lista todos os animais cadastrados. |
| GET | `/animais/:id` | Busca um animal pelo ID. |
| POST | `/animais` | Cadastra um novo animal. |
| PUT | `/animais/:id` | Atualiza os dados de um animal. |
| DELETE | `/animais/:id` | Exclui um animal. |

## 2.1 Autenticação

Todas as rotas de `/animais` exigem um token JWT, obtido no login do servidor de autenticação (`POST http://localhost:3000/usuarios/signin`). Envie o token no header:

`Authorization: Bearer <token>`

O serviço valida o token consultando o servidor de autenticação (`GET /usuarios/validar`). A rota `/health` continua pública.

Se o token não for enviado, for inválido ou estiver expirado, a API retorna 401:

```json
{
  "erro": "Token inválido ou expirado."
}
```

Se o servidor de autenticação estiver fora do ar, retorna 503.

## 3. Detalhamento das rotas

### GET /health

Verifica se a API está funcionando.

Resposta de exemplo:

```json
{
  "mensagem": "Serviço de animais funcionando!"
}
```

### GET /animais

Retorna a lista de todos os animais cadastrados.

Se não houver animais, retorna uma lista vazia:

```json
[]
```

### GET /animais/:id

Busca um animal específico utilizando seu identificador.

Exemplo:

`GET /animais/123`

Se o animal não existir, retorna erro 404:

```json
{
  "erro": "Animal não encontrado."
}
```

### POST /animais

Cadastra um novo animal.

**Campos obrigatórios:**
- nome
- especie

Exemplo de corpo da requisição:

```json
{
  "nome": "Rex",
  "especie": "Cachorro",
  "raca": "Vira-lata",
  "idade": 2,
  "sexo": "Macho",
  "porte": "Médio",
  "imagem": "https://exemplo.com/rex.jpg",
  "descricao": "Cachorro carinhoso e brincalhão."
}
```

A API gera automaticamente um ID para o animal.

Resposta de sucesso: código 201 (Created).

Se nome ou espécie não forem informados, retorna código 400 (Bad Request).

### PUT /animais/:id

Atualiza os dados de um animal cadastrado.

Exemplo:

`PUT /animais/123`

Corpo da requisição:

```json
{
  "nome": "Rex",
  "idade": 3
}
```

A API mantém os campos que não foram enviados e preserva o ID original.

Se o animal não existir, retorna código 404.

### DELETE /animais/:id

Exclui um animal utilizando seu ID.

Exemplo:

`DELETE /animais/123`

Resposta de sucesso:

```json
{
  "mensagem": "Animal excluído com sucesso."
}
```

Se o animal não existir, retorna código 404.

## 4. Códigos de resposta

| Código | Significado |
|---|---|
| 200 | Requisição realizada com sucesso. |
| 201 | Animal cadastrado com sucesso. |
| 400 | Dados obrigatórios não informados. |
| 401 | Token não informado, inválido ou expirado. |
| 404 | Animal não encontrado. |
| 500 | Erro interno ao listar animais. |
| 503 | Servidor de autenticação indisponível. |

## 5. Armazenamento dos dados

Os animais são armazenados no arquivo:

`src/data/animais.json`

A API utiliza esse arquivo para consultar, cadastrar, atualizar e excluir os registros.

## 6. Tecnologias utilizadas

- Node.js
- Express
- JavaScript
- JSON
- CORS

## 7. Integração com o frontend

O frontend React realiza requisições HTTP para a API utilizando `fetch`, enviando o token do usuário logado no header `Authorization`.

A listagem utiliza `GET /animais`, enquanto a página de detalhes utiliza `GET /animais/:id`.

**Porta do serviço:** 3001.