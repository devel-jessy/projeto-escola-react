import './Sobre.css'

function SobreSection() {
  return (
    <section className="section">
      <h2>Sobre o Desenvolvedor</h2>

      <div className="sobre-box">
        <p>
          <strong>Nome:</strong> Jéssica Luisa Lopes Batista
        </p>
        <p>
          <strong>Curso:</strong> Análise e Desenvolvimento de Sistemas - 2º Período
        </p>
        <p>
          <strong>Disciplina:</strong> Front-End Frameworks
        </p>
        <p>
          <strong>Professor:</strong> Bruno Pereira Goncalves
        </p>

        <p className="sobre-texto">
          Este site foi desenvolvido como atividade prática utilizando <strong>React</strong> com <strong>Vite</strong> para praticar componentes e navegação entre páginas. <br></br>O objetivo desse projeto é simular uma escola especializadas em preparação de concursos públicos, utlizando conceitos com SPA (Single Page Application), componentes e navegação interna.
        </p>

        <p className="sobre-texto">
          Sou uma pessoa bem curiosa que gosta de aprender coisas novas, sempre disposta a lidar com algum novo desafio e a enfrentá-lo da melhor forma possível. Posso não ser perfeita, mas busco evoluir cada vez mais.
        </p>
      </div>
    </section>
  )
}

export default SobreSection;