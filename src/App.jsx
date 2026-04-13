import './App.css'
import AcessoBancario from './components/AcessoBancario.jsx'
import AvisoSistema from './components/AvisoSistema.jsx'
import BotaoUniversal from './components/BotaoUniversal.jsx'
import BotaoVerde from './components/BotaoVerde.jsx'
import CabecalhoLoja from './components/CabecalhoLoja.jsx'
import CampoDigitacao from './components/CampoDigitacao.jsx'
import ContadorLikes from './components/ContadorLikes.jsx'
import CrachaVisitante from './components/CrachaVisitante.jsx'
import Disjuntor from './components/Disjuntor.jsx'
import SenhaSecreta from './components/SenhaSecreta.jsx'

function App() {
	return (
		<main className="app-shell">
			<h1>Revisao de Componentes</h1>

			<section className="bloco">
				<h2>Exercicio 1</h2>
				<BotaoVerde />
			</section>

			<section className="bloco">
				<h2>Exercicio 2</h2>
				<CabecalhoLoja />
			</section>

			<section className="bloco">
				<h2>Exercicio 3</h2>
				<div className="linha">
					<BotaoUniversal textoBotao="Cadastrar" />
					<BotaoUniversal textoBotao="Login" />
					<BotaoUniversal textoBotao="Recuperar Senha" />
				</div>
			</section>

			<section className="bloco">
				<h2>Exercicios 4 e 5</h2>
				<div className="linha">
					<CrachaVisitante nome="Ana Clara" acesso="Administrador" />
					<AvisoSistema mensagem="Servidor principal estavel" corAlerta="darkgreen" />
				</div>
			</section>

			<section className="bloco">
				<h2>Exercicios 6 e 7</h2>
				<div className="linha">
					<ContadorLikes />
					<Disjuntor />
				</div>
			</section>

			<section className="bloco">
				<h2>Exercicio 8</h2>
				<CampoDigitacao />
			</section>

			<section className="bloco">
				<h2>Exercicio 9</h2>
				<AcessoBancario />
			</section>

			<section className="bloco">
				<h2>Exercicio 10</h2>
				<SenhaSecreta />
			</section>
		</main>
	)
}

export default App
