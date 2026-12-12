import { useEffect, useState } from 'react'
import axios from 'axios'
import useMensagem from '../../hooks/useMensagem'
import Mensagem from '../Mensagem'
import AdicionarCliente from './AdicionarCliente'
import EditarCliente from './EditarCliente'
import ListaClientes from './ListaClientes'

function Clientes() {
  const [clientes, setClientes] = useState([])
  const [editando, setEditando] = useState(null)
  const { mensagem, sucesso, falha, limpar } = useMensagem()

  useEffect (() => {
    const carregar = async () => {
    try {
      const resposta = await axios.get('http://localhost:5000/api/clientes')
      setClientes(resposta.data)
    } catch (e) {
      falha(e)
    }
  }
    carregar()
}, [])
  const carregar = async () => {
    try {
      const resposta = await axios.get('http://localhost:5000/api/clientes')
      setClientes(resposta.data)
    } catch (e) {
      falha(e)
    }
  }


  const remover = async (cliente) => {
    if (!window.confirm(`Remover o cliente ${cliente.nome}?`)) return
    try {
      await axios.delete(`http://localhost:5000/api/clientes/${cliente.id}`)
      sucesso('Cliente removido com sucesso.')
      carregar()
    } catch (e) {
      falha(e)
    }
  }

  return (
    <section>
      <h1>Clientes</h1>
      <p className="sub">{clientes.length} cadastrado(s)</p>

      <Mensagem mensagem={mensagem} onFechar={limpar} />

      {editando ? (
        <EditarCliente
          key={editando.id}
          cliente={editando}
          onSalvo={() => {
            setEditando(null)
            sucesso('Cliente atualizado com sucesso.')
            carregar()
          }}
          onCancelar={() => setEditando(null)}
          onErro={falha}
        />
      ) : (
        <AdicionarCliente
          onSalvo={() => {
            sucesso('Cliente cadastrado com sucesso.')
            carregar()
          }}
          onErro={falha}
        />
      )}

      <ListaClientes clientes={clientes} onEditar={setEditando} onRemover={remover} />
    </section>
  )
}

export default Clientes