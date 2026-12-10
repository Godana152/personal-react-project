import { useState } from 'react'
import './App.css'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import Headers from './components/Header'


export const projects =[
  {
  id: 1,
  title: "Project 1",
  description: "Description for Project 1",
  image: "/path/to/image1.jpg"
  },
  {
    id: 2,
    title: "Project 2",
    description: "Description for Project 2",
    image: "/path/to/image2.jpg"
  },{
    id: 3,
    title: "Project 3",
    description: "Description for Project 3",
    image: "/path/to/image3.jpg"
  },
  {
    id: 4,
    title: "Project 4",
    description: "Description for Project 4",
    image: "/path/to/image4.jpg"
  }
]
function App({setProjects}) {

function addProject(newProject) {
  setProjects([...projects, newProject]);
}

  return (
    <div className="App">
        <Headers />
        <ProjectForm addProject={addProject} />
        <ProjectList projects={projects} />
    </div>

      )

  
    }

export default App
