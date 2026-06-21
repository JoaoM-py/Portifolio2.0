import linkedinIcon from '../../assets/images/Vector.svg'
import githubIcon from '../../assets/images/Vector (1).svg'
import instagramIcon from '../../assets/images/Vector (2).svg'

import ThemeIcon from '../../assets/images/Group 6.svg'

import './styles.css'

interface props {
 themButton: () => void 
}


export default function Header({themButton}:props) {
  return (
    <header>
      <div className="themeButton">
        <img src={ThemeIcon} alt="mudar tema" onClick={themButton} />
      </div>
      <div className="social">
        <a
          href="https://www.linkedin.com/in/joaomarcoso/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={linkedinIcon} alt="Linkedin" className="linkedin" />
        </a>
        <a
          href="https://github.com/JoaoM-py"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={githubIcon} alt="GitHub" className="middle-icon" />
        </a>
        <a
          href="https://twitter.com/JFatec"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={instagramIcon} alt="Instagram" className="intagram" />
        </a>
      </div>
    </header>
  );
}
