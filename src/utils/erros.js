export function mensagemDeErro(erro) {
  return erro.response?.data?.erro || 'Não foi possível conectar ao servidor.'
}
