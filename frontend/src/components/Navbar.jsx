import React from 'react'
import './Navbar.css'
import { NavLink } from 'react-router'

const Navbar = () => {
    return (
        <div className='navbar'>
            <h3>Web Application</h3>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/pagination">Pagination</NavLink>
            </div>
        </div>
    )
}

export default Navbar