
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

// POST - Adicionar um novo jogo
app.post("/api/jogos", (req, res) => {
  const { name, platform, hours } = req.body;

  // Validar o nome
  if (!name || !name.trim()) {
    return res.status(400).json({
      error: "O nome do jogo é obrigatório."
    });
  }

  // Validar a plataforma
  if (!platform || !platform.trim()) {
    return res.status(400).json({
      error: "A plataforma é obrigatória."
    });
  }

  // Validar as horas
  if (
    hours === undefined ||
    hours === null ||
    hours === "" ||
    !Number.isFinite(Number(hours)) ||
    Number(hours) < 0
  ) {
    return res.status(400).json({
      error: "As horas têm de ser um número igual ou superior a zero."
    });
  }

  // Criar um novo ID
  const novoId = Math.max(0, ...jogos.map(jogo => jogo.id)) + 1;

  // Criar o novo jogo
  const novoJogo = {
    id: novoId,
    name: name.trim(),
    platform: platform.trim(),
    hours: Number(hours)
  };

  // Adicionar o jogo à lista
  jogos.push(novoJogo);

  // Guardar no ficheiro JSON
  save();

  // Responder com o novo jogo
  res.status(201).json(novoJogo);
});

// DELETE - Eliminar um jogo
app.delete("/api/jogos/:id", (req, res) => {
  const id = Number(req.params.id);

  // Procurar a posição do jogo
  const indice = jogos.findIndex(
    (jogo) => jogo.id === id
  );

  // Verificar se o jogo existe
  if (indice === -1) {
    return res.status(404).json({
      error: "Jogo não encontrado."
    });
  }

  // Eliminar o jogo
  jogos.splice(indice, 1);

  // Guardar as alterações
  save();

  // Responder ao pedido
  res.json({
    message: "Jogo eliminado com sucesso."
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ativo na porta ${PORT}`);
});
