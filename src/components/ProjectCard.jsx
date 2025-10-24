import { GitHubIcon } from "./Icons";

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <img
        src={project.image}
        alt={`imagen de ${project.name}`}
        className="project-image"
      />
      <div className="project-data">
        <h3 className="name">{project.name}</h3>
        <p className="text">{project.description}</p>
        <div className="skills">
          {project.skills.map(
            skill => <p className="text">{skill}</p>
          )}
        </div>
        <a href={project.link} target="_blank">
          
        </a>
        <a href={project.repo} target="_blank">
          <GitHubIcon />
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
