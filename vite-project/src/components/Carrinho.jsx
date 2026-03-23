import styles from './Carrinho.module.css';

function Carrinho({ itens }) {
  // Calcula o total usando .reduce()
  const total = itens.reduce((acumulador, item) => {
    return acumulador + item.preco * item.quantidade;
  }, 0);

  return (
    <div className={styles.containerCarrinho}>
      <h2>Resumo do Pedido</h2>

      {/* Lista de produtos usando .map() */}
      <ul className={styles.listaProdutos}>
        {itens.map((item) => (
          <li key={item.id} className={styles.cardItem}>
            <img
              src={item.imagem}
              alt={item.nome}
              className={styles.fotoProduto}
            />

            <div className={styles.infoProduto}>
              <h3>{item.nome}</h3>
              <p>Quantidade: {item.quantidade}</p>
              <p>Preço unitário: R$ {item.preco.toFixed(2)}</p>
            </div>

            <div className={styles.precoBox}>
              R$ {(item.preco * item.quantidade).toFixed(2)}
            </div>
          </li>
        ))}
      </ul>

      <hr className={styles.linhaDivisoria} />

      {/* Total calculado pelo .reduce() */}
      <div className={styles.totalBox}>
        <strong>Total:</strong>
        <span className={styles.valorDestaque}>
          R$ {total.toFixed(2)}
        </span>
      </div>

      <button className={styles.botaoFinalizar}>
        Finalizar Compra
      </button>
    </div>
  );
}

export default Carrinho;