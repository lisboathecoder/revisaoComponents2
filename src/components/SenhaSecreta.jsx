import { useState } from 'react'

function SenhaSecreta() {
  const [senha, setSenha] = useState('')
  const senhaCorreta = senha === 'SENHA123'

  return (
    <div>
      <input
        type="text"
        value={senha}
        onChange={(event) => setSenha(event.target.value)}
        placeholder="Digite a senha secreta"
      />
      <p style={{ color: senhaCorreta ? 'limegreen' : 'red', fontWeight: 700, marginTop: '8px' }}>
        {senhaCorreta ? 'Acesso Concedido' : 'Acesso Negado!'}
      </p>
    </div>
  )
}

export default SenhaSecreta
