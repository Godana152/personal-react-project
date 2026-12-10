import React from "react";
import { useState } from "react";   
import './App.css'  
import App from './App.jsx'
import {useRef} from 'react'


export default function ProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const formRef = useRef(null);

  const newProject = {
    title,
    description,
    image
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addProject(newProject);

    setTitle("");
    setDescription("");
    setImage("");
  };

  useEffect(() => {
    formRef.current.focus();
  }, []);

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Project Title"
        ref={formRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Project Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="Project Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <button type="submit">Add Project</button>
    </form>
  );
}