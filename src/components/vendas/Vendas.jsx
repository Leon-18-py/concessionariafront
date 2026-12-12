import { useEffect, useState } from 'react'
import axios from 'axios'
import useMensagem from '../../hooks/useMensagem'
import Mensagem from '../Mensagem'
import ListaVendas from './ListaVendas'
import RegistrarVenda from './RegistrarVenda'

function Vendas() {
  const [vendas, setVendas] = useState([])
  const [veiculos, setVeiculos] = useState([])
  const [clientes, setClientes] = useState([])
  const { mensagem, sucesso, falha, limpar } = useMensagem()

  const carregar = async () => {
    try {
      const [v, d, c] = await Promise.all([
        axios.get('http://localhost:5000/api/vendas'),
        axios.get('http://localhost:5000/api/veiculos/disponiveis'),
        axios.get('http://localhost:5000/api/clientes'),
      ])
      setVendas(v.data)
      setVeiculos(d.data)
      setClientes(c.data)
    } catch (e) {
      falha(e)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  return (
    <section>
      <h1>Vendas</h1>

      <Mensagem mensagem={mensagem} onFechar={limpar} />

      <RegistrarVenda
        veiculos={veiculos}
        clientes={clientes}
        onSalvo={() => {
          sucesso('Venda registrada com sucesso.')
          carregar()
        }}
        onErro={falha}
      />

      <ListaVendas vendas={vendas} />
    </section>
  )
}

export default Vendas