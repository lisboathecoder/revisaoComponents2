function CrachaVisitante({ nome, acesso }) {
  return (
    <div
      style={{
        border: '1px solid #b8b8b8',
        borderRadius: '10px',
        padding: '14px',
        minWidth: '220px',
      }}
    >
      <p style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>{nome}</p>
      <p>Nível de Acesso: {acesso}</p>
    </div>
  )
}

export default CrachaVisitante
