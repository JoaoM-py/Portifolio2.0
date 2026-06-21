import perfilImage from "../../assets/images/EU2.png";
import "./styles.css";

export default function ProfileCard() {
  return (
    <section id="ProfileCard">
      <aside className="profile-card">
        <div className="profile-photo">
          <img src={perfilImage} alt="João Marcos Oliveira" />
        </div>

        <h1>João Marcos</h1>
        <h2>Desenvolvedor Full Stack</h2>

        <div className="profile-line" />

        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/joaomarcoso"
            target="_blank"
            rel="noopener noreferrer"
          >
            in
          </a>

          <a
            href="https://github.com/JoaoM-py"
            target="_blank"
            rel="noopener noreferrer"
          >
            GH
          </a>

          <a href="mailto:joao.jmadr@gmail.com">@</a>

          <a
            href="https://wa.me/5512996363453"
            target="_blank"
            rel="noopener noreferrer"
          >
            W
          </a>
        </div>

        <a className="hire-button" href="mailto:joao.jmadr@gmail.com">
          me contrate
        </a>
      </aside>
    </section>
  );
}