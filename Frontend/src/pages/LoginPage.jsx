import React, { useState } from 'react';
import { login } from '../services/api';
import { useNavigate } from 'react-router-dom';

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(120deg, #6366f1 0%, #60a5fa 100%)',
    },
    card: {
        background: '#fff',
        padding: '2.5rem 2rem',
        borderRadius: '16px',
        boxShadow: '0 6px 32px rgba(99,102,241,0.13)',
        minWidth: '320px',
        maxWidth: '90vw',
        textAlign: 'center',
    },
    heading: {
        marginBottom: '1.5rem',
        color: '#3730a3',
        fontWeight: 700,
        fontSize: '2rem',
        letterSpacing: '1px',
    },
    input: {
        width: '100%',
        padding: '0.75rem 1rem',
        margin: '0.5rem 0',
        border: '1px solid #c7d2fe',
        borderRadius: '8px',
        fontSize: '1rem',
        outline: 'none',
        transition: 'border 0.2s',
    },
    button: {
        width: '100%',
        padding: '0.75rem',
        marginTop: '1rem',
        background: 'linear-gradient(90deg, #6366f1 60%, #60a5fa 100%)',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 600,
        fontSize: '1.1rem',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(99,102,241,0.08)',
        transition: 'background 0.2s, transform 0.1s',
    }
};

const LoginPage = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await login(formData);
            localStorage.setItem('token', data.token);
            navigate('/dashboard');
        } catch (error) {
            alert('Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <form style={styles.card} onSubmit={handleSubmit}>
                <div style={styles.heading}>Librarian Login</div>
                <input
                    style={styles.input}
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    required
                    autoFocus
                />
                <input
                    style={styles.input}
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />
                <button style={styles.button} type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>
        </div>
    );
};

export default LoginPage;