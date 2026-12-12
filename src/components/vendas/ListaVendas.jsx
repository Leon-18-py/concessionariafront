import { dataBR, real, rotuloPagamento } from '../../utils/formatar'

function ListaVendas({ vendas }) {
  const total = vendas.reduce((soma, v) => soma + v.valor_venda, 0)

  return (
    <>
      <p className="sub">
        {vendas.length} venda(s) registrada(s)
        {vendas.length > 0 && <> · total {real(total)}</>}
      </p>
      <div className="cartao tabela-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Data</th>
              <th>Veículo</th>
              <th>Cliente</th>
              <th>Valor</th>
              <th>Pagamento</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {vendas.length === 0 && (
              <tr><td colSpan="7" className="vazio">Nenhuma venda registrada.</td></tr>
            )}
            {vendas.map((v) => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>{dataBR(v.data_venda)}</td>
                <td>{v.veiculo.marca} {v.veiculo.modelo} <span className="suave">· {v.veiculo.placa}</span></td>
                <td>{v.cliente.nome}</td>
                <td>{real(v.valor_venda)}</td>
                <td>{rotuloPagamento(v.forma_pagamento)}</td>
                <td><span className="selo selo-ok">{v.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default ListaVendas