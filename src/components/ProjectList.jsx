import ProjectCard from "./ProjectCard";
import "../styles/projectList.css";

export default function ProjectList({ projects }) {
    return (
        <div className="project-list">
            {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    );
}