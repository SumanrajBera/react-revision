import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router'

const Layout = () => {
    return (
        <div style={{ display: "flex", flexDirection: "column" }}>
            <Navbar />
            <Outlet style={{ flex: "1" }} />
        </div>
    )
}

export default Layout