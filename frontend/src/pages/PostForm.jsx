import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';

const PostForm = () => {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [tags, setTags] = useState('');
    const [error, setError] = useState('');
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    useEffect(() => {
        if (isEdit) {
            api.get(`/posts/${id}`)
                .then(res => {
                    setTitle(res.data.title);
                    setBody(res.data.body);
                    setTags(res.data.tags.map(t => t.name).join(', '));
                })
                .catch(err => setError('Error loading post'));
        }
    }, [id, isEdit]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const tagArray = tags.split(',').map(t => t.trim()).filter(t => t !== '');

        if (tagArray.length === 0) {
            setError('At least one tag is required');
            return;
        }

        const data = { title, body, tags: tagArray };

        try {
            if (isEdit) {
                await api.put(`/posts/${id}`, data);
            } else {
                await api.post('/posts', data);
            }
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving post');
        }
    };

    return (
        <div className="glass-card" style={{ maxWidth: '800px', margin: '2rem auto' }}>
            <h2>{isEdit ? 'Edit Post' : 'Create New Post'}</h2>
            {error && <p style={{ color: 'var(--error)', margin: '1rem 0' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label>Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="input-group">
                    <label>Body</label>
                    <textarea
                        rows="10"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        required
                        style={{ resize: 'vertical' }}
                    ></textarea>
                </div>
                <div className="input-group">
                    <label>Tags (comma separated)</label>
                    <input
                        type="text"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        placeholder="e.g. tech, lifestyle, coding"
                        required
                    />
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button type="submit" className="btn btn-primary">{isEdit ? 'Update Post' : 'Publish Post'}</button>
                    <button type="button" className="btn" onClick={() => navigate(-1)}>Cancel</button>
                </div>
            </form>
        </div>
    );
};

export default PostForm;
