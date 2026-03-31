import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const MyBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingBlog, setEditingBlog] = useState(null);
    const [editForm, setEditForm] = useState({ title: '', content: '', image: '' });
    const { axios } = useAppContext();

    useEffect(() => {
        fetchMyBlogs();
    }, []);

    const fetchMyBlogs = async () => {
        try {
            const response = await axios.get('/api/blog/producer/my-blogs');
            if (response.data.success) {
                setBlogs(response.data.blogs);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
            toast.error('Error loading blogs');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (blogId) => {
        if (!window.confirm('Are you sure you want to delete this blog?')) {
            return;
        }

        try {
            const response = await axios.delete(`/api/blog/producer/${blogId}`);
            if (response.data.success) {
                setBlogs(blogs.filter(blog => blog._id !== blogId));
                toast.success('Blog deleted successfully');
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error('Error deleting blog:', error);
            toast.error('Error deleting blog');
        }
    };

    const handleEdit = (blog) => {
        setEditingBlog(blog._id);
        setEditForm({
            title: blog.title,
            content: blog.content.replace(/<[^>]*>/g, ''), // Strip HTML for editing
            image: blog.image || ''
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        
        if (!editForm.title.trim() || !editForm.content.trim()) {
            toast.error('Please fill in title and content');
            return;
        }

        try {
            const response = await axios.put(`/api/blog/producer/${editingBlog}`, editForm);
            if (response.data.success) {
                setBlogs(blogs.map(blog => 
                    blog._id === editingBlog ? response.data.blog : blog
                ));
                setEditingBlog(null);
                setEditForm({ title: '', content: '', image: '' });
                toast.success('Blog updated successfully');
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error('Error updating blog:', error);
            toast.error('Error updating blog');
        }
    };

    const getStatusBadge = (status) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            approved: 'bg-green-100 text-green-800 border-green-200',
            rejected: 'bg-red-100 text-red-800 border-red-200'
        };

        return (
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${styles[status]}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    const canEdit = (status) => status === 'pending' || status === 'rejected';

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto p-6">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
                    <div className="space-y-4">
                        {[1, 2, 3].map(item => (
                            <div key={item} className="bg-gray-200 h-32 rounded-lg"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-medium text-gray-800 mb-2">My Blogs</h1>
                <p className="text-gray-600">Manage your blog posts and track their status</p>
            </div>

            {blogs.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <h3 className="text-xl font-medium text-gray-800 mb-2">No blogs yet</h3>
                    <p className="text-gray-600 mb-6">Start sharing your knowledge by writing your first blog post</p>
                    <button
                        onClick={() => window.location.href = '/producer/write-blog'}
                        className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        Write Your First Blog
                    </button>
                </div>
            ) : (
                <div className="space-y-6">
                    {blogs.map((blog) => (
                        <div key={blog._id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
                            {editingBlog === blog._id ? (
                                <form onSubmit={handleUpdate} className="p-6">
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            value={editForm.title}
                                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Image URL (Optional)
                                        </label>
                                        <input
                                            type="url"
                                            value={editForm.image}
                                            onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                        />
                                    </div>
                                    
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Content
                                        </label>
                                        <textarea
                                            value={editForm.content}
                                            onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                                            rows={8}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none"
                                            required
                                        />
                                    </div>
                                    
                                    <div className="flex gap-3">
                                        <button
                                            type="submit"
                                            className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 transition-colors"
                                        >
                                            Update Blog
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setEditingBlog(null)}
                                            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex-1">
                                            <h3 className="text-xl font-medium text-gray-800 mb-2">{blog.title}</h3>
                                            <div className="flex items-center gap-4 text-sm text-gray-600">
                                                <span>
                                                    Created: {new Date(blog.createdAt).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric',
                                                        year: 'numeric'
                                                    })}
                                                </span>
                                                {blog.updatedAt !== blog.createdAt && (
                                                    <span>
                                                        Updated: {new Date(blog.updatedAt).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            year: 'numeric'
                                                        })}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        {getStatusBadge(blog.status)}
                                    </div>

                                    {blog.image && (
                                        <div className="mb-4">
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                className="w-full max-h-48 object-cover rounded-lg"
                                            />
                                        </div>
                                    )}

                                    <div className="mb-6">
                                        <div 
                                            className="text-gray-700 line-clamp-3"
                                            dangerouslySetInnerHTML={{ 
                                                __html: blog.content.substring(0, 200) + '...' 
                                            }}
                                        />
                                    </div>

                                    <div className="flex gap-3">
                                        {canEdit(blog.status) && (
                                            <>
                                                <button
                                                    onClick={() => handleEdit(blog)}
                                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(blog._id)}
                                                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                                                >
                                                    Delete
                                                </button>
                                            </>
                                        )}
                                        
                                        {blog.status === 'approved' && (
                                            <span className="text-sm text-gray-500 self-center">
                                                Approved blogs cannot be edited
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBlogs;