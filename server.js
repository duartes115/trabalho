
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Caminho do ficheiro JSON
const ficheiro = path.join(__dirname, "jogos.json");

// Ler os jogos ao iniciar o servidor
let jogos = JSON.parse(
  fs.readFileSync(ficheiro, "utf8")
);

// Guardar os jogos no ficheiro
function save() {
  fs.writeFileSync(
    ficheiro,
    JSON.stringify(jogos, null, 2)
  );
}

// GET - Obter todos os jogos
app.get("/api/jogos", (req, res) => {
  res.json(jogos);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ativo na porta ${PORT}`);
});
