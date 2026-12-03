
# GameShelf

## 1. Descrição do projeto

O GameShelf é uma aplicação web desenvolvida para gerir uma coleção pessoal de videojogos.

A aplicação permite consultar os jogos existentes, adicionar novos jogos e eliminar jogos da coleção. Os dados são guardados num ficheiro JSON, permitindo manter as alterações mesmo depois de reiniciar o servidor.

## 2. Tecnologias utilizadas

### Back-end
- Node.js
- Express.js
- CORS
- JavaScript
- JSON

### Front-end
- React
- Vite
- JavaScript
- HTML
- CSS

## 3. Estrutura do projeto

```text
GameShelf/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Item.jsx
│   │   ├── Formulario.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── jogos.json
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 4. Funcionalidades

- Consultar todos os jogos da coleção.
- Adicionar novos jogos.
- Indicar o nome, a plataforma e as horas jogadas.
- Validar os dados antes de adicionar um jogo.
- Eliminar jogos através do respetivo ID.
- Guardar automaticamente as alterações no ficheiro JSON.
- Atualizar a lista sem recarregar a página.
- Apresentar mensagens de erro quando ocorre algum problema.

## 5. API

A aplicação utiliza uma API REST desenvolvida com Express.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/jogos` | Consultar todos os jogos |
| POST | `/api/jogos` | Adicionar um novo jogo |
| DELETE | `/api/jogos/:id` | Eliminar um jogo pelo ID |

### Exemplo de um jogo

```json
{
  "id": 1,
  "name": "Minecraft",
  "platform": "PC",
  "hours": 120
}
```

### Validações

Na criação de um jogo:
- O nome é obrigatório.
- A plataforma é obrigatória.
- As horas têm de ser um número igual ou superior a zero.
- Caso os dados sejam inválidos, a API devolve o código HTTP 400.

Na eliminação:
- O jogo tem de existir.
- Caso não exista, a API devolve o código HTTP 404.

## 6. Instalação e execução

### Requisitos
- Node.js
- npm

### Instalar as dependências do Back-end

Na pasta principal do projeto:

```bash
npm install
```

### Instalar as dependências do Front-end

```bash
cd client
npm install
```

### Iniciar o Back-end

Na pasta principal:

```bash
node server.js
```

O servidor fica disponível em:

```text
http://localhost:3000
```

### Iniciar o Front-end

Num segundo terminal:

```bash
cd client
npm run dev
```

A aplicação fica normalmente disponível em:

```text
http://localhost:5173
```

## 7. Armazenamento de dados

Os jogos são armazenados no ficheiro `jogos.json`.

Sempre que um jogo é adicionado ou eliminado, a função `save()` atualiza automaticamente o ficheiro, garantindo a persistência dos dados.

## 8. Autores

- Duarte Sousa
- Bruno Lagoeiro

## 9. Contexto académico

Projeto desenvolvido no âmbito da disciplina de TGPSI.
