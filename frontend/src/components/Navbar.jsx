import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">RawMart Blog</Link>
            <div className="nav-links">
                {user ? (
                    <>
                        <Link to="/">Feed</Link>
                        <Link to="/posts/create">New Post</Link>
                        <span style={{ color: 'var(--text-muted)' }}>{user.name}</span>
                        <button onClick={handleLogout} className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
