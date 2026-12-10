import React from "react";
import { useState,useEffect } from "react";   
import {useRef, useId} from 'react'


export default function ProjectForm({ addProject }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const formRef = useRef(null);
  const inputId = useId()

  const titleId = useId();
  const descriptionId = useId();
  const imageId = useId();
  
  const newProject = {
    title,
    description,
    image
  }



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
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Project Title"
        ref={formRef}
        id={titleId}
        value={newProject.title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        name="description"
        rows="4"
        placeholder="Project Description"
        id={descriptionId}
        value={newProject.description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Project Image URL"
        id={imageId}
        value={newProject.image}
        onChange={(e) => setImage(e.target.value)}
        required
      />
      <button type="submit">Add Project</button>
    </form>
  );
}