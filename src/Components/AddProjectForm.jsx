import React, { useState } from 'react'

const AddProjectForm = ({ onAddProject }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title || !description) return

    const newProject = {
      id: Date.now(),
      title,
      description,
      category: 'General',
      image: 'https://via.placeholder.com/300x200',
    }

    onAddProject(newProject)
    setTitle('')
    setDescription('')
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Add Project</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <label style={styles.label}>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>
          Add
        </button>
      </form>
    </div>
  )
}

const styles = {
  container: {
    backgroundColor: '#f0f0f0',
    borderRadius: '10px',
    padding: '1.5rem',
    border: '1px solid #ddd',
  },
  heading: {
    margin: '0 0 1rem 0',
    fontSize: '1.5rem',
    color: '#1a1a2e',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontWeight: 'normal',
    color: '#333',
    fontSize: '1rem',
  },
  input: {
    padding: '0.6rem',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    outline: 'none',
    backgroundColor: 'white',
  },
  textarea: {
    padding: '0.6rem',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    outline: 'none',
    minHeight: '100px',
    resize: 'vertical',
    backgroundColor: 'white',
  },
  button: {
    width: '80px',
    padding: '0.5rem',
    backgroundColor: 'white',
    color: '#1a1a2e',
    border: '1px solid #ccc',
    borderRadius: '5px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
}

export default AddProjectForm