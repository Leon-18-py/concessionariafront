import { useEffect, useState } from 'react'
import axios from 'axios'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Painel from './components/Painel'
import Clientes from './components/clientes/Clientes'
import Veiculos from './components/veiculos/Veiculos'
import Vendas from './components/vendas/Vendas'

function App() {
  const [funcionario, setFuncionario] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [pagina, setPagina] = useState('painel')

  useEffect(() => {
    const verificarLogin = async () => {
      try {
        const resposta = await axios.get('http://localhost:5000/api/auth/me')
        setFuncionario(resposta.data)
      } catch {
        setFuncionario(null)
      } finally {
        setCarregando(false)
      }
    }
    verificarLogin()
  }, [])

  const sair = async () => {
    await axios.post('http://localhost:5000/api/auth/logout')
    setFuncionario(null)
    setPagina('painel')
  }

  if (carregando) return <p className="carregando">Carregando...</p>
  if (!funcionario) return <Login onLogin={setFuncionario} />

  return (
    <>
      <Navbar funcionario={funcionario} pagina={pagina} onNavegar={setPagina} onSair={sair} />
      <main className="conteudo">
        {pagina === 'painel' && <Painel funcionario={funcionario} />}
        {pagina === 'clientes' && <Clientes />}
        {pagina === 'veiculos' && <Veiculos />}
        {pagina === 'vendas' && <Vendas />}
      </main>
    </>
  )
}

export default App