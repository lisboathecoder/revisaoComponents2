function AvisoSistema({ mensagem, corAlerta }) {
  return (
    <p
      style={{
        backgroundColor: corAlerta,
        color: 'white',
        padding: '10px 12px',
        borderRadius: '8px',
        fontWeight: 700,
      }}
    >
      {mensagem}
    </p>
  )
}

export default AvisoSistema
