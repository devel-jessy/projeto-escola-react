import './Concursos.css'

function ConcursosSection() {
  const cursos = [
    {
      id: 1,
      nome: 'Carreiras Policiais',
      desc: 'Preparação para PRF, PF, PM e PC com foco em legislação, penal e físico.',
      img: '/policial.jpg',
    },
    {
      id: 2,
      nome: 'Área Fiscal Completa',
      desc: 'Curso intensivo para Receita Federal, SEFAZ e fiscos municipais.',
      img: '/fiscal.jpeg',
    },
    {
      id: 3,
      nome: 'Tribunais do Trabalho (TRT)',
      desc: 'Conteúdos específicos para cargos de técnico e analista judiciário.',
      img: '/trt.avif',
    },
    {
      id: 4,
      nome: 'Carreiras Administrativas',
      desc: 'Preparatório para concursos de prefeituras e órgãos administrativos.',
      img: '/admin-policia.jpeg',
    },
    {
      id: 5,
      nome: 'TI para Concursos',
      desc: 'Foco em informática, redes, segurança da informação e banca CEBRASPE/FCC.',
      img: '/concurso-ti.jpg',
    },
    {
      id: 6,
      nome: 'Carreiras de Tribunais Superiores',
      desc: 'Conteúdo direcionado para STJ, STF, TST e tribunais federais.',
      img: '/tribunais.webp',
    },
  ]

  return (
    <section className="section">
      <h2>Concursos e Cursos Preparatórios</h2>
      <p className="intro">
        Confira alguns dos principais cursos oferecidos pela <strong>Alpha Concursos</strong>.
        Cada curso foi estruturado pensando nas principais bancas e editais recentes.
      </p>

      <div className="cards-grid">
        {cursos.map((curso) => (
          <article key={curso.id} className="card">
            <img src={curso.img} alt={curso.nome} className="card-image" />
            <div className="card-body">
              <h3 className="card-title">{curso.nome}</h3>
              <p className="card-desc">{curso.desc}</p>
              <button className="card-button">Ver detalhes</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ConcursosSection