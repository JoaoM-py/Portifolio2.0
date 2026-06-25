import "./styles.css";

export default function AboutMe() {
  return (
    <aside id="AboutMe">
      <div className="about-header">
        <span>About me</span>
        <div className="about-line"></div>
      </div>

      <div className="about-content">
        <h2>
          Me chamo <span>João Marcos</span>
        </h2>

        <p>
          Sou desenvolvedor Full Stack com foco em Backend, atuando na construção
          de APIs, microsserviços e soluções escaláveis. Tenho experiência com
          Node.js, TypeScript, PostgreSQL, Redis, Docker e React, além de projetos
          voltados à integração de sistemas, automação de processos e melhoria de
          performance.
          <br />
          <br />
          Gosto de transformar problemas reais em soluções bem estruturadas,
          buscando escrever código limpo, reutilizável e fácil de manter. Também
          venho evoluindo meus conhecimentos em arquitetura de software, cloud,
          DevOps e inteligência artificial aplicada ao desenvolvimento.
        </p>

        <div className="about-stats">
          <div className="stat-card">
            <strong>3+</strong>
            <span>Anos de <br/> 
                  experiência
              </span>
          </div>

          <div className="stat-card">
            <strong>20+</strong>
            <span>Projetos <br/> 
              desenvolvidos</span>
          </div>
        </div>
      </div>
    </aside>
  );
}