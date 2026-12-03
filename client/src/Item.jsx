
function Item({ jogo, onEliminar }) {
  return (
    <div className="item">
      <h2>{jogo.name}</h2>

      <p>Plataforma: {jogo.platform}</p>
      <p>Horas jogadas: {jogo.hours}</p>

      <button
        className="btn-eliminar"
        onClick={() => onEliminar(jogo.id)}
      >
        Eliminar
      </button>
    </div>
  );
}

export default Item;
