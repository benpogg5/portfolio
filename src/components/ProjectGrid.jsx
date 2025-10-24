import { useEffect, useState } from "react";
import FilterBar from "./FilterBar";
import ProjectCard from "./ProjectCard";

const ProjectGrid = () => {
  const [projects, setProjects] = useState([]);

  useEffect(()=> {
    fetch("/data/projects.json")
      .then(response => response.json())
      .then(data => setProjects(data))
  }, [])

  return (
    <div className="projects-div">
      <div className="project-grid">
        {
          projects.length > 0 ? projects.map(
            project => <ProjectCard key={project.id} project={project} />
          ) :
          <p className="text">Aún no he cargado proyectos.</p>
        }
      </div>
    </div>
  );
};

export default ProjectGrid;
