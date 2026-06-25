import perfilImage from "../../assets/images/EU2.png";
import linkedin from "../../assets/socials/in.svg";
import github from "../../assets/socials/hub.svg";
import wapp from "../../assets/socials/wapp.svg";
import email from "../../assets/socials/at.svg";


import "./styles.css";

export default function ProfileCard() {
  return (
    <section id="ProfileCard">
      <aside className="profile-card">
        <div className="profile-photo">
          <img src={perfilImage} alt="João Marcos Oliveira" />
        </div>

        <h1>
          <span>&lt;</span>João Marcos<span>/&gt;</span>
          </h1>
          
        <h2>
          Desenvolvedor Full Stack
        </h2>

        <div className="profile-line" />

        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/joaomarcoso"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={linkedin}/>
            
          </a>

          <a
            href="https://github.com/JoaoM-py"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={github} width="60" height="30" ></img>
          </a>

          <a href="mailto:joao.jmadr@gmail.com">
            <img src={email} width="60" height="30" ></img>
          </a>

          <a
            href="https://wa.me/5512996363453"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={wapp} width="60" height="30" ></img>
          </a>
        </div>

        <a className="hire-button" href="mailto:joao.jmadr@gmail.com">
          me contrate
        </a>
      </aside>
    </section>
  );
}