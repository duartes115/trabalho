
function Item({ jogo }) {
  return (
    <div className="item">
      <h2>{jogo.name}</h2>

      <p>Plataforma: {jogo.platform}</p>

      <p>Horas jogadas: {jogo.hours}</p>
    </div>
  );
}

export default Item;
