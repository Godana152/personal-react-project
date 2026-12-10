import { useState } from 'react'
import './App.css'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import Headers from './components/Header'


const projects =[
  {
  id: 1,
  title: "Spotify",
  description: "An app that allows users to search for songs, albums, and artists, and create playlists.",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSq5bzBSykcjYD7QCfin81BkQdpcWTDH4TJdFnEiVwMg&s"
  },
  {
    id: 2,
    title: "Netflix",
    description: "An app that allows users to browse and watch movies and TV shows.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8b8RDCqAbp7_cmIaw3INHbyJpNfcVjVg0x6Ljo7uW3g&s=10"
  },{
    id: 3,
    title: "amazon",
    description: "An e-commerce platform for buying and selling products.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzclP2QxHc1EGkSRa_4ActD5NXt4F-1p07l7XVYYAHXA&s=10"
  },
  {
    id: 4,
    title: "Youtube",
    description: "An app for watching videos.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw9kfUBavQCgjyRpGvCzl807G-WGi-aAWUhpaHN8q06A&s=10"
  }
]
function App() {
  const [projectItems, setProjectItems] = useState(projects);

  function addProject(newProject) {
    setProjectItems((currentProjects) => [
      ...currentProjects,newProject
       
    ]);
  }

  return (
    <div className="App">
        <Headers />
        <ProjectForm addProject={addProject} />
        <ProjectList projects={projectItems} />
    </div>

      )

  
    }

export default App
