import { useState } from 'react'
import axios from 'axios'
import { telefone as formatarTelefone } from '../../utils/formatar'

function EditarCliente({ cliente, onSalvo, onCancelar, onErro }) {
  const [nome, setNome] = useState(cliente.nome)
  const [email, setEmail] = useState(cliente.email)
  const [telefone, setTelefone] = useState(formatarTelefone(cliente.telefone))

  const atualizar = async (e) => {
    e.preventDefault()
    try {
      await axios.put(`http://localhost:5000/api/clientes/${cliente.id}`, { nome, email, telefone })
      onSalvo()
    } catch (erro) {
      onErro(erro)
    }
  }

  return (
    <form className="cartao form-grade" onSubmit={atualizar}>
      <h2>Editar cliente #{cliente.id}</h2>
      <label>
        Nome
        <input type="text"
        placeholder='Digite o novo nome' 
        value={nome} 
        onChange={(e) => setNome(e.target.value)} required />
      </label>
      <label>
        E-mail
        <input type="email"
        placeholder='Digite o novo email' 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Telefone
        <input type="text" 
        placeholder='Digite o novo telefone'
        value={telefone} 
        onChange={(e) => setTelefone(e.target.value)} required />
      </label>
      <div className="botoes">
        <button type="submit" className="botao">Salvar</button>
        <button type="button" className="botao botao-cinza" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}

export default EditarCliente