import { useState } from 'react'
import axios from 'axios'

function AdicionarVeiculo({ onSalvo, onErro }) {
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [ano, setAno] = useState('')
  const [placa, setPlaca] = useState('')
  const [preco, setPreco] = useState('')

  const cadastrar = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/api/veiculos', { marca, modelo, ano, placa, preco })
      setMarca('')
      setModelo('')
      setAno('')
      setPlaca('')
      setPreco('')
      onSalvo()
    } catch (erro) {
      onErro(erro)
    }
  }

  return (
    <form className="cartao form-grade" onSubmit={cadastrar}>
      <h2>Novo veículo</h2>
      <label>
        Marca
        <input type="text" 
        placeholder='Digite a marca'
        value={marca} 
        onChange={(e) => setMarca(e.target.value)} required />
      </label>
      <label>
        Modelo
        <input type="text"
        placeholder='Digite o modelo' 
        value={modelo} 
        onChange={(e) => setModelo(e.target.value)} required />
      </label>
      <label>
        Ano
        <input type="number" 
        min="1900" 
        placeholder='Digite o ano'
        value={ano} 
        onChange={(e) => setAno(e.target.value)} required />
      </label>
      <label>
        Placa
        <input type="text" 
        className="maiusculo" 
        maxLength="10" 
        placeholder="ABC1D23"
        value={placa} onChange={(e) => setPlaca(e.target.value)} required />
      </label>
      <label>
        Preço (R$)
        <input type="number" 
        step="0.01" 
        min="0.01" 
        placeholder='Digite o preço'
        value={preco}
        onChange={(e) => setPreco(e.target.value)} required />
      </label>
      <div className="botoes">
        <button type="submit" className="botao">Cadastrar</button>
      </div>
    </form>
  )
}

export default AdicionarVeiculo