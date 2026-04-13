import { useState } from 'react'

function CampoDigitacao() {
  const [termo, setTermo] = useState('')

  return (
    <div>
      <h1 style={{ fontSize: '2.2rem', margin: '0 0 12px' }}>{termo || 'Digite algo...'}</h1>
      <input
        type="text"
        value={termo}
        onChange={(event) => setTermo(event.target.value)}
        placeholder="Escreva aqui"
      />
    </div>
  )
}

export default CampoDigitacao
