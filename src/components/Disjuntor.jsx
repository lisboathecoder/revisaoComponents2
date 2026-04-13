import { useState } from 'react'

function Disjuntor() {
  const [ligado, setLigado] = useState(false)

  return (
    <div>
      <p>{ligado ? 'Sistema ON' : 'Sistema OFF'}</p>
      <button onClick={() => setLigado(!ligado)}>Alternar Sistema</button>
    </div>
  )
}

export default Disjuntor
