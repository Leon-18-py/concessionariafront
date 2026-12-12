export const FORMAS_PAGAMENTO = [
  { valor: 'pix', rotulo: 'Pix' },
  { valor: 'dinheiro', rotulo: 'Dinheiro' },
  { valor: 'cartao_credito', rotulo: 'Cartão de crédito' },
  { valor: 'cartao_debito', rotulo: 'Cartão de débito' },
  { valor: 'financiamento', rotulo: 'Financiamento' },
  { valor: 'boleto', rotulo: 'Boleto' },
]

export function rotuloPagamento(valor) {
  return FORMAS_PAGAMENTO.find((f) => f.valor === valor)?.rotulo ?? valor
}

export function telefone(valor) {
  const d = String(valor ?? '').replace(/\D/g, '')
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return valor ?? ''
}

export function real(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function dataBR(iso) {
  const [ano, mes, dia] = String(iso).split('-')
  return `${dia}/${mes}/${ano}`
}

export function hoje() {
  return new Date().toLocaleDateString('en-CA')
}