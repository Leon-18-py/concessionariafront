import { useState } from 'react'

function BuscarVeiculos({ onBuscar, onLimpar }) {
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [disponiveis, setDisponiveis] = useState(false)

  const buscar = (e) => {
    e.preventDefault()
    onBuscar({ marca: marca.trim(), modelo: modelo.trim(), disponiveis })
  }

  const limpar = () => {
    setMarca('')
    setModelo('')
    setDisponiveis(false)
    onLimpar()
  }

  return (
    <>
      <form className="cartao filtros" onSubmit={buscar}>
        <label>
          Marca
          <input type="text" placeholder="Ex.: Fiat" value={marca} onChange={(e) => setMarca(e.target.value)} />
        </label>
        <label>
          Modelo
          <input type="text" placeholder="Ex.: Uno" value={modelo} onChange={(e) => setModelo(e.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={disponiveis} onChange={(e) => setDisponiveis(e.target.checked)} />
          Somente disponíveis
        </label>
        <div className="botoes">
          <button type="submit" className="botao">Buscar</button>
          <button type="button" className="botao botao-cinza" onClick={limpar}>Limpar</button>
        </div>
      </form>
      <p className="dica">A busca por marca ou modelo considera apenas veículos disponíveis.</p>
    </>
  )
}

export default BuscarVeiculos