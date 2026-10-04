import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
    return (
        <div style={{ width: "100%", padding: "2rem", marginBottom: "1rem", border: "1px solid", display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem" }}>
            <Link to="/">Miscellaneous</Link>
            <Link to="/pagination">Pagination</Link>
        </div>
    )
}

export default Navbar