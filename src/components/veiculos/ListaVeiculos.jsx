import { real } from '../../utils/formatar'

function ListaVeiculos({ veiculos, onEditar, onRemover }) {
  return (
    <div className="cartao tabela-wrap">
      <table>
        <thead>
          <tr>
            <th>Placa</th>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Ano</th>
            <th>Preço</th>
            <th>Status</th>
            <th className="col-acoes">Ações</th>
          </tr>
        </thead>
        <tbody>
          {veiculos.length === 0 && (
            <tr><td colSpan="7" className="vazio">Nenhum veículo encontrado.</td></tr>
          )}
          {veiculos.map((v) => (
            <tr key={v.id}>
              <td>{v.placa}</td>
              <td>{v.marca}</td>
              <td>{v.modelo}</td>
              <td>{v.ano}</td>
              <td>{real(v.preco)}</td>
              <td>
                {v.disponivel
                  ? <span className="selo selo-ok">Disponível</span>
                  : <span className="selo selo-off">Indisponível</span>}
              </td>
              <td className="col-acoes">
                <button className="botao botao-pequeno" onClick={() => onEditar(v)}>Editar</button>
                <button className="botao botao-pequeno botao-perigo" onClick={() => onRemover(v)}>Remover</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ListaVeiculos