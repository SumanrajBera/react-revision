import React from 'react'
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import ContextProvider from './ContextProvider';

const Layout = () => {
    return (
        <div className="layout">
            <Navbar />

            <main className="content">
                <ContextProvider>
                    <Outlet />
                </ContextProvider>
            </main>
        </div>
    );
};
export default Layout