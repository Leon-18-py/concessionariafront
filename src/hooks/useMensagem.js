import { useState } from 'react'
import { mensagemDeErro } from '../utils/erros'

export default function useMensagem() {
  const [mensagem, setMensagem] = useState(null)

  const sucesso = (texto) => setMensagem({ tipo: 'ok', texto })
  const falha = (erro) => setMensagem({ tipo: 'erro', texto: mensagemDeErro(erro) })
  const limpar = () => setMensagem(null)

  return { mensagem, sucesso, falha, limpar }
}
