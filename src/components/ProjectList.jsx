import React from "react";
import ProjectCard from "./ProjectCard";
import { useState } from "react";

export default function ProjectList({ projects }) {
const [projectList, setProjectList] = useState(projects);

  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}