import React from 'react'

const ProjectCard = ({ project }) => {
  return (
    <div style={styles.card}>
      <img src={project.image} alt={project.title} style={styles.image} />
      <div style={styles.content}>
        <h3 style={styles.title}>{project.title}</h3>
        <p style={styles.description}>{project.description}</p>
      </div>
    </div>
  )
}

const styles = {
  card: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    borderBottom: '1px solid #eee',
  },
  image: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '8px',
    border: '1px solid #ddd',
    flexShrink: 0,
  },
  content: {
    flex: 1,
  },
  title: {
    margin: '0 0 0.3rem 0',
    fontSize: '1.1rem',
    color: '#1a1a2e',
  },
  description: {
    margin: 0,
    color: '#666',
    fontSize: '0.9rem',
    lineHeight: '1.4',
  },
}

export default ProjectCard