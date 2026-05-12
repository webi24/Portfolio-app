import React from 'react'

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}> pm ruCreative Agency</h1>
      <ul style={styles.links}>
        <li>Home</li>
        <li>Projects</li>
        <li>Contact</li>
      </ul>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    padding: '1rem 2rem',
    color: 'white',
  },
  logo: {
    fontSize: '1.5rem',
    margin: 0,
  },
  links: {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none',
    margin: 0,
    padding: 0,
    cursor: 'pointer',
  },
}

export default Navbar