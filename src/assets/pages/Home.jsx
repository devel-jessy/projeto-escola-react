
import './Home.css'

function HomeSection() {
  return (
    <section className="section">
      <h2>Bem-vindo à Alpha Concursos</h2>
      <p className="intro">
        A <strong>Alpha Concursos</strong> é uma escola fictícia especializada na preparação
        para concursos públicos em diversas áreas. Nosso foco é oferecer
        materiais atualizados, professores experientes e uma metodologia
        direcionada para a aprovação.
      </p>

      <h3>Áreas de concursos que preparamos</h3>
      <ul className="areas-list">
        <li>👮‍♂️ Área Policial (PM, PC, PRF, PF)</li>
        <li>🧾 Área Fiscal (Receita, SEFAZ, ISS, Tribunais de Contas)</li>
        <li>🖥️ Área de TI (Analista de Sistemas, Suporte, Desenvolvimento)</li>
        <li>📑 Área Administrativa (prefeituras, órgãos municipais, estaduais e federais)</li>
        <li>⚖️ Área Jurídica (TRT, TRF, TJ, MPU – cargos de apoio)</li>
        <li>🏛️ Tribunais em geral (TRT, TRF, TRE, TJ)</li>
      </ul>

      <div className="cta-box">
        <h3>Pronto para começar?</h3>
        <p>
          Explore a área de <strong>Concursos</strong> para conhecer nossos cursos
          preparados especialmente para o seu objetivo.
        </p>
      </div>
    </section>
  )
}

export default HomeSection;
