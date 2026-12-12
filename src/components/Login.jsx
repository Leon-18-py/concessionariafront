import { useState } from 'react'
import axios from 'axios'
import { mensagemDeErro } from '../utils/erros'

function Login({ onLogin }) {
  const [login, setLogin] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  const entrar = async (e) => {
    e.preventDefault()
    setErro('')
    try {
      const resposta = await axios.post('http://localhost:5000/api/auth/login', { login, senha })
      onLogin(resposta.data)
    } catch (err) {
      setErro(mensagemDeErro(err))
    }
  }

  return (
    <section className="cartao cartao-login">
      <h1>🚗 Concessionária</h1>
      <p className="sub">Acesso restrito a funcionários</p>

      {erro && <div className="aviso aviso-erro">{erro}</div>}

      <form onSubmit={entrar}>
        <label>
          Login
          <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} required autoFocus />
        </label>
        <label>
          Senha
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </label>
        <button type="submit" className="botao botao-cheio">Entrar</button>
      </form>
    </section>
  )
}

export default Login