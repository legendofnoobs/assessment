import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [image, setImage] = useState(null);
    const [errors, setErrors] = useState({});
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        if (image) formData.append('image', image);

        try {
            await signup(formData);
            navigate('/');
        } catch (err) {
            if (err.response?.status === 400) {
                setErrors(err.response.data);
            } else {
                setErrors({ general: 'Error creating account' });
            }
        }
    };

    return (
        <div style={{ maxWidth: '450px', margin: '4rem auto' }} className="glass-card">
            <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Create Account</h2>
            {errors.general && <p style={{ color: 'var(--error)', marginBottom: '1rem', fontSize: '0.875rem' }}>{errors.general}</p>}
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label>Full Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    {errors.name && <small style={{ color: 'var(--error)' }}>{errors.name[0]}</small>}
                </div>
                <div className="input-group">
                    <label>Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    {errors.email && <small style={{ color: 'var(--error)' }}>{errors.email[0]}</small>}
                </div>
                <div className="input-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    {errors.password && <small style={{ color: 'var(--error)' }}>{errors.password[0]}</small>}
                </div>
                <div className="input-group">
                    <label>Profile Image</label>
                    <input type="file" onChange={(e) => setImage(e.target.files[0])} accept="image/*" />
                    {errors.image && <small style={{ color: 'var(--error)' }}>{errors.image[0]}</small>}
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign Up</button>
            </form>
            <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Login</Link>
            </p>
        </div>
    );
};

export default Signup;
