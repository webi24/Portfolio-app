import React, { useState } from 'react'
import SearchBar from './Components/SearchBar'
import ProjectList from './Components/ProjectList'
import AddProjectForm from './Components/AddProjectForm'

const initialProjects = [
  {
    id: 1,
    title: 'Brand Identity Design',
    category: 'Branding',
    description: 'A complete brand identity design for a tech startup including logo, colors, and typography.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=200&fit=crop',
  },
  {
    id: 2,
    title: 'E-Commerce Website',
    category: 'Web Design',
    description: 'A fully responsive e-commerce platform with modern UI and seamless user experience.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop',
  },
  {
    id: 3,
    title: 'Mobile App Design',
    category: 'UI/UX',
    description: 'A clean and intuitive mobile app design for a food delivery service.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop',
  },
  {
    id: 4,
    title: 'Social Media Campaign',
    category: 'Marketing',
    description: 'A creative social media campaign that increased brand awareness by 200 percent.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=200&fit=crop',
  },
  {
    id: 5,
    title: 'Photography Portfolio',
    category: 'Photography',
    description: 'A stunning photography portfolio website for a professional photographer.',
    image: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=400&h=200&fit=crop',
  },
  {
    id: 6,
    title: 'Corporate Dashboard',
    category: 'Web Design',
    description: 'An analytics dashboard for a corporate client with real time data visualization.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop',
  },
]

const App = () => {
  const [projects, setProjects] = useState(initialProjects)
  const [searchQuery, setSearchQuery] = useState('')

  function handleAddProject(newProject) {
    setProjects([...projects, newProject])
  }

  const filteredProjects = projects.filter(
    (project) =>
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>Personal Project Showcase App</h1>
      </header>
      <div style={styles.container}>
        <AddProjectForm onAddProject={handleAddProject} />
        <div style={styles.searchAndList}>
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <ProjectList projects={filteredProjects} />
        </div>
      </div>
    </div>
  )
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#2c2c2c',
    fontFamily: 'sans-serif',
  },
  header: {
    backgroundColor: 'white',
    padding: '1.5rem 2rem',
    borderBottom: '2px solid #ddd',
    textAlign: 'center',
  },
  headerTitle: {
    margin: 0,
    fontSize: '1.8rem',
    color: '#1a1a2e',
  },
  container: {
    maxWidth: '700px',
    margin: '2rem auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    padding: '0 1rem',
  },
  searchAndList: {
    backgroundColor: 'white',
    borderRadius: '10px',
    border: '1px solid #ddd',
    overflow: 'hidden',
  },
}

export default App