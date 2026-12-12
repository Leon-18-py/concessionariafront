import { useEffect, useState } from 'react'
import axios from 'axios'
import { mensagemDeErro } from '../utils/erros'

function Painel({ funcionario }) {
  const [resumo, setResumo] = useState(null)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const carregar = async () => {
      try {
        const [clientes, disponiveis, vendas] = await Promise.all([
          axios.get('http://localhost:5000/api/clientes'),
          axios.get('http://localhost:5000/api/veiculos/disponiveis'),
          axios.get('http://localhost:5000/api/vendas'),
        ])
        setResumo({
          clientes: clientes.data.length,
          disponiveis: disponiveis.data.length,
          vendas: vendas.data.length,
        })
      } catch (e) {
        setErro(mensagemDeErro(e))
      }
    }
    carregar()
  }, [])

  return (
    <section>
      <h1>Olá, {funcionario.login}</h1>
      <p className="sub">Resumo da concessionária</p>

      {erro && <div className="aviso aviso-erro">{erro}</div>}

      {resumo && (
        <div className="grade">
          <div className="cartao numero">
            <span className="valor">{resumo.clientes}</span>
            <span className="rotulo">Clientes cadastrados</span>
          </div>
          <div className="cartao numero">
            <span className="valor">{resumo.disponiveis}</span>
            <span className="rotulo">Veículos disponíveis</span>
          </div>
          <div className="cartao numero">
            <span className="valor">{resumo.vendas}</span>
            <span className="rotulo">Vendas realizadas</span>
          </div>
        </div>
      )}
    </section>
  )
}

export default Painel