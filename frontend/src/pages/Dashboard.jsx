import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { Clock, MessageSquare, Tag as TagIcon } from 'lucide-react';

const Dashboard = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const res = await api.get('/posts');
            setPosts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getRemainingTime = (createdAt) => {
        const created = new Date(createdAt);
        const expires = new Date(created.getTime() + 24 * 60 * 60 * 1000);
        const now = new Date();
        const diff = expires - now;

        if (diff <= 0) return 'Expired';

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${mins}m left`;
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading posts...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Feed</h1>
                <Link to="/posts/create" className="btn btn-primary">Create Post</Link>
            </div>

            {posts.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center' }}>
                    <p>No posts yet. Be the first to share something!</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {posts.map(post => (
                        <Link key={post.id} to={`/posts/${post.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div className="glass-card post-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div className="badge">
                                        <Clock size={12} style={{ marginRight: '4px' }} />
                                        {getRemainingTime(post.created_at)}
                                    </div>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                        By {post.author.name}
                                    </span>
                                </div>
                                <h3 style={{ marginBottom: '1rem' }}>{post.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', flex: 1, marginBottom: '1.5rem' }}>
                                    {post.body.substring(0, 100)}...
                                </p>
                                <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem', fontSize: '0.8rem' }}>
                                    <span><MessageSquare size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {post.comments.length}</span>
                                    <span><TagIcon size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {post.tags.length}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
