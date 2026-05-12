import React from 'react'

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder=" Search projects..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={styles.input}
      />
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    padding: '1rem 2rem',
  },
  input: {
    width: '100%',
    maxWidth: '500px',
    padding: '0.75rem 1rem',
    borderRadius: '25px',
    border: '2px solid #1a1a2e',
    fontSize: '1rem',
    outline: 'none',
  },
}

export default SearchBar