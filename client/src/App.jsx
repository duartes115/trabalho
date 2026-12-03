
import { useEffect, useState } from "react";
import Item from "./Item";
import Formulario from "./Formulario";
import "./App.css";

function App() {
  const [jogos, setJogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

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

  function adicionarJogo(novoJogo) {
    setJogos((jogosAtuais) => [
      ...jogosAtuais,
      novoJogo
    ]);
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

      <div className="lista">
        {jogos.map((jogo) => (
          <Item
            key={jogo.id}
            jogo={jogo}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
