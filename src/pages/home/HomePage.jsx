import ContactList from "../../components/ContactList";
import ProjectGrid from "../../components/ProjectGrid";

import picture from "../../assets/images/picture.png";

const HomePage = () => {
  return (
    <main className="main home-page">
      <section className="hero" id="home">
        <h1 className="title">Benjamín Poggio</h1>
        <p className="subtitle">desarrollador front-end</p>
        <ContactList />
      </section>
      <section className="experience" id="experiencia">
        <h2 className="subtitle">Experiencia</h2>
        <p className="text">
          Aún no tengo experiencia profesional. Sin embargo estoy escuchando
          ofertas.
        </p>
        <p className="text">
          Mientras tanto, puedes ver mi{" "}
          <strong>
            <a href="#proyectos">trabajo</a>
          </strong>{" "}
          en la siguiente sección.
        </p>
      </section>
      <section className="projects" id="proyectos">
        <h2 className="subtitle">Proyectos</h2>
        <ProjectGrid />
      </section>
      <section className="about" id="sobre-mi">
        <h2 className="subtitle">Sobre mí</h2>
        <div className="content-div">
          <img src={picture} alt="foto de mi cara" className="picture" />
          <div>
            <p className="text">
              Soy un <strong>desarrollador web</strong> autodidacta{" "}
              <strong>uruguayo</strong> con más de 6 meses de formación.
            </p>
            <p className="text">
              Estudié un bachiller de informática y estoy{" "}
              <strong>certificado en desarrollo front-end</strong>.
            </p>
            <p className="text">
              Mi conocimiento se basa en <strong>React</strong>.
            </p>
            <ContactList />
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
