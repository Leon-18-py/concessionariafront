import { useEffect, useState } from 'react'
import axios from 'axios'
import useMensagem from '../../hooks/useMensagem'
import Mensagem from '../Mensagem'
import AdicionarVeiculo from './AdicionarVeiculo'
import BuscarVeiculos from './BuscarVeiculos'
import EditarVeiculo from './EditarVeiculo'
import ListaVeiculos from './ListaVeiculos'

const FILTROS_VAZIOS = { marca: '', modelo: '', disponiveis: false }

function Veiculos() {
  const [veiculos, setVeiculos] = useState([])
  const [filtros, setFiltros] = useState(FILTROS_VAZIOS)
  const [editando, setEditando] = useState(null)
  const { mensagem, sucesso, falha, limpar } = useMensagem()


  const carregar = async (f = filtros) => {
    try {
      let resposta
      if (f.marca || f.modelo || f.disponiveis) {
        const params = {}
        if (f.marca) params.marca = f.marca
        if (f.modelo) params.modelo = f.modelo
        resposta = await axios.get('http://localhost:5000/api/veiculos/disponiveis', { params })
      } else {
        resposta = await axios.get('http://localhost:5000/api/veiculos')
      }
      setVeiculos(resposta.data)
    } catch (e) {
      falha(e)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  const buscar = (novosFiltros) => {
    setFiltros(novosFiltros)
    carregar(novosFiltros)
  }

  const remover = async (veiculo) => {
    if (!window.confirm(`Remover o veículo ${veiculo.placa}?`)) return
    try {
      await axios.delete(`http://localhost:5000/api/veiculos/${veiculo.placa}`)
      sucesso('Veículo removido com sucesso.')
      carregar()
    } catch (e) {
      falha(e)
    }
  }

  return (
    <section>
      <h1>Veículos</h1>
      <p className="sub">{veiculos.length} encontrado(s)</p>

      <Mensagem mensagem={mensagem} onFechar={limpar} />

      {editando ? (
        <EditarVeiculo
          key={editando.placa}
          veiculo={editando}
          onSalvo={() => {
            setEditando(null)
            sucesso('Veículo atualizado com sucesso.')
            carregar()
          }}
          onCancelar={() => setEditando(null)}
          onErro={falha}
        />
      ) : (
        <AdicionarVeiculo
          onSalvo={() => {
            sucesso('Veículo cadastrado com sucesso.')
            carregar()
          }}
          onErro={falha}
        />
      )}

      <BuscarVeiculos onBuscar={buscar} onLimpar={() => buscar(FILTROS_VAZIOS)} />

      <ListaVeiculos veiculos={veiculos} onEditar={setEditando} onRemover={remover} />
    </section>
  )
}

export default Veiculos