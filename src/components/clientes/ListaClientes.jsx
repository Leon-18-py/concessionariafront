import { telefone } from '../../utils/formatar'

function ListaClientes({ clientes, onEditar, onRemover }) {
  return (
    <div className="cartao tabela-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Telefone</th>
            <th className="col-acoes">Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientes.length === 0 && (
            <tr><td colSpan="5" className="vazio">Nenhum cliente cadastrado.</td></tr>
          )}
          {clientes.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.nome}</td>
              <td>{c.email}</td>
              <td>{telefone(c.telefone)}</td>
              <td className="col-acoes">
                <button className="botao botao-pequeno" onClick={() => onEditar(c)}>Editar</button>
                <button className="botao botao-pequeno botao-perigo" onClick={() => onRemover(c)}>Remover</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ListaClientes