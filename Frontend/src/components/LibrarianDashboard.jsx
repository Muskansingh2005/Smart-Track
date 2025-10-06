import React from 'react';
import { Link } from 'react-router-dom';

const LibrarianDashboard = () => {
    const dashboardStyles = {
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
    };
    const navStyles = {
        display: 'flex',
        gap: '20px',
        marginTop: '20px'
    };
    const linkStyles = {
        textDecoration: 'none',
        padding: '10px 15px',
        backgroundColor: '#007bff',
        color: 'white',
        borderRadius: '5px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    };

    return (
        <div style={dashboardStyles}>
            <h2>Librarian Dashboard</h2>
            <p>Welcome! Manage your library resources from here.</p>
            <nav style={navStyles}>
                <Link to="/issue-return" style={linkStyles}>Issue / Return Books</Link>
                <Link to="/manage-books" style={linkStyles}>Manage Books</Link>
                <Link to="/manage-students" style={linkStyles}>Manage Students</Link>
                <Link to="/transaction-logs" style={linkStyles}>View Logs</Link>
            </nav>
        </div>
    );
};

export default LibrarianDashboard;