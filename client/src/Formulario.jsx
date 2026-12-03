
import { useState } from "react";

function Formulario({ onAdicionar }) {

  const [name, setName] = useState("");
  const [platform, setPlatform] = useState("");
  const [hours, setHours] = useState("");

  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function adicionarJogo(e) {
    e.preventDefault();

    setErro("");
    setEnviando(true);

    try {
      const resposta = await fetch(
        "http://localhost:3000/api/jogos",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            platform,
            hours
          })
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.error);
      }

      onAdicionar(dados);

      setName("");
      setPlatform("");
      setHours("");

    } catch (error) {
      setErro(error.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={adicionarJogo} className="formulario">

      <h2>Adicionar jogo</h2>

      <input
        type="text"
        placeholder="Nome do jogo"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      >
        <option value="">Escolher plataforma</option>
        <option value="PC">PC</option>
        <option value="PlayStation">PlayStation</option>
        <option value="Xbox">Xbox</option>
        <option value="Nintendo Switch">Nintendo Switch</option>
      </select>

      <input
        type="number"
        placeholder="Horas jogadas"
        min="0"
        step="any"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />

      {erro && <p className="erro-form">{erro}</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? "A adicionar..." : "Adicionar jogo"}
      </button>

    </form>
  );
}

export default Formulario;
