import { useState } from 'react'
import axios from 'axios'

function AdicionarCliente({ onSalvo, onErro }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const cadastrar = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/api/clientes', { nome, email, telefone })
      setNome('')
      setEmail('')
      setTelefone('')
      onSalvo()
    } catch (erro) {
      onErro(erro)
    }
  }

  return (
    <form className="cartao form-grade" onSubmit={cadastrar}>
      <h2>Novo cliente</h2>
      <label>
        Nome
        <input type="text" 
        placeholder='Digite o nome'
        value={nome} 
        onChange={(e) => setNome(e.target.value)} required />
      </label>
      <label>
        E-mail
        <input type="email" 
        value={email} 
        placeholder='Digite o email'
        onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label>
        Telefone
        <input type="text" 
        placeholder="Digite o telefone"
        value={telefone}       
        onChange={(e) => setTelefone(e.target.value)} required />
      </label>
      <div className="botoes">
        <button type="submit" className="botao">Cadastrar</button>
      </div>
    </form>
  )
}

export default AdicionarCliente