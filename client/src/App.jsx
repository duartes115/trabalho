
import { useEffect, useState } from "react";
import Item from "./Item";
import Formulario from "./Formulario";
import "./App.css";

function App() {
  const [jogos, setJogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [erroEliminar, setErroEliminar] = useState("");

  // GET - Carregar os jogos
  useEffect(() => {
    fetch("http://localhost:3000/api/jogos")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Erro no pedido");
        }

        return res.json();
      })
      .then((dados) => {
        setJogos(dados);
      })
      .catch(() => {
        setErro("Não foi possível carregar os jogos.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // POST - Adicionar um jogo
  function adicionarJogo(novoJogo) {
    setJogos((jogosAtuais) => [
      ...jogosAtuais,
      novoJogo
    ]);
  }

  // DELETE - Eliminar um jogo
  async function eliminarJogo(id) {
    setErroEliminar("");

    try {
      const resposta = await fetch(
        `http://localhost:3000/api/jogos/${id}`,
        {
          method: "DELETE"
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.error);
      }

      // Atualizar a lista após confirmação do servidor
      setJogos((jogosAtuais) =>
        jogosAtuais.filter((jogo) => jogo.id !== id)
      );

    } catch (error) {
      setErroEliminar(
        error.message || "Não foi possível eliminar o jogo."
      );
    }
  }

  if (loading) {
    return <p>A carregar jogos...</p>;
  }

  if (erro) {
    return <p>{erro}</p>;
  }

  return (
    <div className="app">
      <h1>GameShelf</h1>

      <Formulario onAdicionar={adicionarJogo} />

      {erroEliminar && (
        <p className="erro-form">{erroEliminar}</p>
      )}

      <div className="lista">
        {jogos.map((jogo) => (
          <Item
            key={jogo.id}
            jogo={jogo}
            onEliminar={eliminarJogo}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
