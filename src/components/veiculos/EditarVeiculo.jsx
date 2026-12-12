import { useState } from 'react'
import axios from 'axios'

function EditarVeiculo({ veiculo, onSalvo, onCancelar, onErro }) {
  const [preco, setPreco] = useState(Number(veiculo.preco).toFixed(2))
  const [disponivel, setDisponivel] = useState(veiculo.disponivel ? 'true' : 'false')

  const atualizar = async (e) => {
    e.preventDefault()
    try {
      await axios.patch(`http://localhost:5000/api/veiculos/${veiculo.placa}`, {
        preco,
        disponivel: disponivel === 'true',
      })
      onSalvo()
    } catch (erro) {
      onErro(erro)
    }
  }

  return (
    <form className="cartao form-grade" onSubmit={atualizar}>
      <h2>Editar {veiculo.marca} {veiculo.modelo} — {veiculo.placa}</h2>
      <label>
        Preço (R$)
        <input type="number" step="0.01" min="0.01" value={preco}
               onChange={(e) => setPreco(e.target.value)} required />
      </label>
      <label>
        Disponibilidade
        <select value={disponivel} onChange={(e) => setDisponivel(e.target.value)}>
          <option value="true">Disponível</option>
          <option value="false">Indisponível</option>
        </select>
      </label>
      <div className="botoes">
        <button type="submit" className="botao">Salvar</button>
        <button type="button" className="botao botao-cinza" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}

export default EditarVeiculo