import { useState } from 'react'
import axios from 'axios'
import { FORMAS_PAGAMENTO, hoje, real } from '../../utils/formatar'

function RegistrarVenda({ veiculos, clientes, onSalvo, onErro }) {
  const [placa, setPlaca] = useState('')
  const [clienteId, setClienteId] = useState('')
  const [forma, setForma] = useState('')
  const [valor, setValor] = useState('')
  const [data, setData] = useState(hoje())

  const escolherVeiculo = (e) => {
    const nova = e.target.value
    setPlaca(nova)
    const veiculo = veiculos.find((v) => v.placa === nova)
    setValor(veiculo ? Number(veiculo.preco).toFixed(2) : '')
  }

  const registrar = async (e) => {
    e.preventDefault()
    const corpo = { placa, cliente_id: clienteId, forma_pagamento: forma }
    if (valor !== '') corpo.valor_venda = valor
    if (data) corpo.data_venda = data
    try {
      await axios.post('http://localhost:5000/api/vendas', corpo)
      setPlaca('')
      setClienteId('')
      setForma('')
      setValor('')
      setData(hoje())
      onSalvo()
    } catch (erro) {
      onErro(erro)
    }
  }

  const semDados = veiculos.length === 0 || clientes.length === 0

  return (
    <form className="cartao form-grade" onSubmit={registrar}>
      <h2>Nova venda</h2>

      {veiculos.length === 0 && (
        <div className="aviso aviso-info largura-total">Não há veículos disponíveis para venda.</div>
      )}
      {clientes.length === 0 && (
        <div className="aviso aviso-info largura-total">Não há clientes cadastrados.</div>
      )}

      <label>
        Veículo (somente disponíveis)
        <select value={placa} onChange={escolherVeiculo} required>
          <option value="">Selecione...</option>
          {veiculos.map((v) => (
            <option key={v.placa} value={v.placa}>
              {v.marca} {v.modelo} {v.ano} — {v.placa} — {real(v.preco)}
            </option>
          ))}
        </select>
      </label>

      <label>
        Cliente
        <select value={clienteId} onChange={(e) => setClienteId(e.target.value)} required>
          <option value="">Selecione...</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>{c.nome} — {c.email}</option>
          ))}
        </select>
      </label>

      <label>
        Forma de pagamento
        <select value={forma} onChange={(e) => setForma(e.target.value)} required>
          <option value="">Selecione...</option>
          {FORMAS_PAGAMENTO.map((f) => (
            <option key={f.valor} value={f.valor}>{f.rotulo}</option>
          ))}
        </select>
      </label>

      <label>
        Valor final (R$)
        <input type="number" step="0.01" min="0.01" placeholder="Em branco = preço de tabela"
               value={valor} onChange={(e) => setValor(e.target.value)} />
      </label>

      <label>
        Data da venda
        <input type="date" value={data} onChange={(e) => setData(e.target.value)} />
      </label>

      <div className="botoes">
        <button type="submit" className="botao" disabled={semDados}>Registrar venda</button>
      </div>
    </form>
  )
}

export default RegistrarVenda