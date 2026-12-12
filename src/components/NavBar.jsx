const ITENS = [
  { id: 'painel', rotulo: 'Início' },
  { id: 'clientes', rotulo: 'Clientes' },
  { id: 'veiculos', rotulo: 'Veículos' },
  { id: 'vendas', rotulo: 'Vendas' },
]

function Navbar({ funcionario, pagina, onNavegar, onSair }) {
  return (
    <header className="topo">
      <span className="marca">🚗 Concessionária</span>
      <nav>
        {ITENS.map((item) => (
          <button
            key={item.id}
            className={pagina === item.id ? 'ativo' : ''}
            onClick={() => onNavegar(item.id)}
          >
            {item.rotulo}
          </button>
        ))}
      </nav>
      <div className="usuario">
        <span>{funcionario.login}</span>
        <button className="botao botao-sec" onClick={onSair}>Sair</button>
      </div>
    </header>
  )
}

export default Navbar