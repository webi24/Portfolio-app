import React from 'react'
import ProjectCard from './ProjectCard'

const ProjectList = ({ projects }) => {
  return (
    <div>
      {projects.length === 0 ? (
        <p style={styles.noProjects}>No projects found.</p>
      ) : (
        projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))
      )}
    </div>
  )
}

const styles = {
  noProjects: {
    textAlign: 'center',
    color: '#666',
    fontSize: '1rem',
    padding: '2rem',
  },
}

export default ProjectList