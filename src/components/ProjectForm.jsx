import React from "react";
import { useState,useEffect } from "react";   
import {useRef} from 'react'


export default function ProjectForm({ addProject }) {

  const newProject = {
    title,
    description,
    image
  }

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const formRef = useRef(null);


  function handleSubmit (e) {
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
        value={newProject.title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        name="description"
        rows="4"
        placeholder="Project Description"
        value={newProject.description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="Project Image URL"
        value={newProject.image}
        onChange={(e) => setImage(e.target.value)}
      />
      <button type="submit">Add Project</button>
    </form>
  );
}