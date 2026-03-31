import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';

const AllBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const { axios, navigate } = useAppContext();

    useEffect(() => {
        fetchAllBlogs();
    }, []);

    const fetchAllBlogs = async () => {
        try {
            const response = await axios.get('/api/blog/approved');
            if (response.data.success) {
                setBlogs(response.data.blogs);
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleBlogClick = (blogId) => {
        navigate(`/blog/${blogId}`);
        window.scrollTo(0, 0);
    };

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8 mt-16">
                <div className="text-center mb-12">
                    <div className="h-8 bg-gray-200 rounded mx-auto w-48 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mx-auto w-96"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                        <div key={item} className="bg-gray-200 rounded-lg h-64 animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 mt-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-medium text-gray-800 mb-4">Blog</h1>
                <p className="text-gray-600 text-lg">Discover insights from our community of producers</p>
            </div>

            {blogs.length === 0 ? (
                <div className="text-center py-16">
                    <h2 className="text-2xl font-medium text-gray-800 mb-4">No blogs available</h2>
                    <p className="text-gray-600 mb-6">Check back later for new content from our producers</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        Back to Home
                    </button>
                </div>
            ) : (
                <div className="space-y-6">
                    {blogs.map((blog) => (
                        <div
                            key={blog._id}
                            onClick={() => handleBlogClick(blog._id)}
                            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer overflow-hidden border border-gray-100 flex flex-col sm:flex-row"
                        >
                            {blog.image && (
                                <div className="sm:w-1/3 w-full h-48 sm:h-auto overflow-hidden flex-shrink-0">
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                            )}
                            
                            <div className={`p-6 flex-1 ${!blog.image ? 'w-full' : ''}`}>
                                <h3 className="text-xl font-medium text-gray-800 mb-2 leading-6">
                                    {blog.title}
                                </h3>
                                
                                <p className="text-sm text-gray-600 mb-3">
                                    by {blog.producer?.name}
                                </p>
                                
                                <div 
                                    className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed"
                                    dangerouslySetInnerHTML={{ 
                                        __html: blog.content.replace(/<[^>]*>/g, '').substring(0, 200) + (blog.content.length > 200 ? '...' : '')
                                    }}
                                />
                                
                                <div className="flex items-center justify-between">
                                    <p className="text-xs text-gray-500">
                                        {new Date(blog.createdAt).toLocaleDateString('en-US', {
                                            weekday: 'long',
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </p>
                                    <button className="text-primary text-sm font-medium hover:text-primary/80 transition-colors">
                                        Read More →
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {blogs.length > 0 && (
                <div className="text-center mt-12">
                    <button
                        onClick={() => navigate('/')}
                        className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium"
                    >
                        Back to Home
                    </button>
                </div>
            )}
        </div>
    );
};

export default AllBlogs;