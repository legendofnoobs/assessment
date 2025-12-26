import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Trash2, Edit, MessageSquare, User as UserIcon } from 'lucide-react';

const PostDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [comment, setComment] = useState('');
    const [editingComment, setEditingComment] = useState(null);
    const [editBody, setEditBody] = useState('');

    useEffect(() => {
        fetchPost();
    }, [id]);

    const fetchPost = async () => {
        try {
            const res = await api.get(`/posts/${id}`);
            setPost(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeletePost = async () => {
        if (window.confirm('Delete this post?')) {
            await api.delete(`/posts/${id}`);
            navigate('/');
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        await api.post(`/posts/${id}/comments`, { body: comment });
        setComment('');
        fetchPost();
    };

    const handleDeleteComment = async (commentId) => {
        if (window.confirm('Delete this comment?')) {
            await api.delete(`/comments/${commentId}`);
            fetchPost();
        }
    };

    const handleUpdateComment = async (commentId) => {
        await api.put(`/comments/${commentId}`, { body: editBody });
        setEditingComment(null);
        fetchPost();
    };

    if (!post) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading post...</div>;

    const isAuthor = user?.id === post.user_id;

    return (
        <div style={{ maxWidth: '850px', margin: '2rem auto' }}>
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div>
                        <h1 style={{ marginBottom: '0.5rem' }}>{post.title}</h1>
                        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            <span>By {post.author.name}</span>
                            <span>{new Date(post.created_at).toLocaleDateString()}</span>
                        </div>
                    </div>
                    {isAuthor && (
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <Link to={`/posts/edit/${post.id}`} className="btn"><Edit size={18} /></Link>
                            <button onClick={handleDeletePost} className="btn" style={{ color: 'var(--error)' }}><Trash2 size={18} /></button>
                        </div>
                    )}
                </div>

                <div style={{ whiteSpace: 'pre-wrap', marginBottom: '2rem', lineHeight: '1.8' }}>
                    {post.body}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                    {post.tags.map(tag => (
                        <span key={tag.id} className="badge">#{tag.name}</span>
                    ))}
                </div>
            </div>

            <div className="glass-card">
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MessageSquare size={20} /> Comments ({post.comments.length})
                </h3>

                <form onSubmit={handleCommentSubmit} style={{ marginBottom: '2rem' }}>
                    <div className="input-group">
                        <textarea
                            placeholder="Add a comment..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Post Comment</button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {post.comments.map(c => (
                        <div key={c.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                                        <UserIcon size={16} />
                                    </div>
                                    <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{c.user.name}</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(c.created_at).toLocaleDateString()}</span>
                                </div>
                                {user?.id === c.user_id && (
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button onClick={() => { setEditingComment(c.id); setEditBody(c.body); }} className="btn" style={{ padding: '0.2rem' }}><Edit size={14} /></button>
                                        <button onClick={() => handleDeleteComment(c.id)} className="btn" style={{ padding: '0.2rem', color: 'var(--error)' }}><Trash2 size={14} /></button>
                                    </div>
                                )}
                            </div>

                            {editingComment === c.id ? (
                                <div>
                                    <textarea
                                        value={editBody}
                                        onChange={(e) => setEditBody(e.target.value)}
                                        style={{ marginBottom: '0.5rem' }}
                                    ></textarea>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button onClick={() => handleUpdateComment(c.id)} className="btn btn-primary" style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}>Save</button>
                                        <button onClick={() => setEditingComment(null)} className="btn" style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}>Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <p style={{ fontSize: '0.95rem' }}>{c.body}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PostDetail;
