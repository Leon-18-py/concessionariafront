function Mensagem({ mensagem, onFechar }) {
  if (!mensagem) return null
  return (
    <div className={`aviso aviso-${mensagem.tipo}`}>
      <span>{mensagem.texto}</span>
      <button className="fechar" onClick={onFechar} aria-label="Fechar">×</button>
    </div>
  )
}

export default Mensagem
