import { data } from "../../../public/static/project";
import "./styles.css";

export default function Carousel() {
  const items = [...data, ...data];

  return (
    <section className="carousel" aria-label="Projetos">
      <div className="carousel__track">
        {items.map((item, index) => (
          <a
            key={`${item.title}-${index}`}
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="project-card"
          >
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                className="project-card__image"
              />
            )}

            <div className="project-card__content">
              <h3 className="project-card__title">{item.title}</h3>

              {item.description && (
                <p className="project-card__description">
                  {item.description}
                </p>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}