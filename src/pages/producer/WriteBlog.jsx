import React, { useState, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const WriteBlog = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const { axios } = useAppContext();
    const contentRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!title.trim() || !content.trim()) {
            toast.error('Please fill in title and content');
            return;
        }

        setSubmitting(true);
        try {
            const response = await axios.post('/api/blog/create', {
                title: title.trim(),
                content: content.trim(),
                image: image.trim()
            });

            if (response.data.success) {
                toast.success('Blog submitted for review');
                setTitle('');
                setContent('');
                setImage('');
                if (contentRef.current) {
                    contentRef.current.innerHTML = '';
                }
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error('Error creating blog:', error);
            toast.error('Error submitting blog');
        } finally {
            setSubmitting(false);
        }
    };

    const handleContentChange = () => {
        if (contentRef.current) {
            setContent(contentRef.current.innerHTML);
        }
    };

    const formatText = (command, value = null) => {
        document.execCommand(command, false, value);
        handleContentChange();
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-medium text-gray-800 mb-2">Write Blog</h1>
                <p className="text-gray-600">Share your insights and knowledge with the community</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Blog Title */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Blog Title *
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter your blog title"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                        required
                    />
                </div>

                {/* Blog Image URL */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Blog Image URL (Optional)
                    </label>
                    <input
                        type="url"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="https://example.com/image.jpg"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                    {image && (
                        <div className="mt-3">
                            <img
                                src={image}
                                alt="Preview"
                                className="max-w-xs h-32 object-cover rounded-lg border"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>
                    )}
                </div>

                {/* Rich Text Editor */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Blog Content *
                    </label>
                    
                    {/* Toolbar */}
                    <div className="border border-gray-300 rounded-t-lg bg-gray-50 p-2 flex flex-wrap gap-1">
                        <button
                            type="button"
                            onClick={() => formatText('bold')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors font-bold"
                        >
                            B
                        </button>
                        <button
                            type="button"
                            onClick={() => formatText('italic')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors italic"
                        >
                            I
                        </button>
                        <button
                            type="button"
                            onClick={() => formatText('underline')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors underline"
                        >
                            U
                        </button>
                        <div className="border-l border-gray-300 mx-1"></div>
                        <button
                            type="button"
                            onClick={() => formatText('formatBlock', 'h2')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                        >
                            H2
                        </button>
                        <button
                            type="button"
                            onClick={() => formatText('formatBlock', 'h3')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                        >
                            H3
                        </button>
                        <button
                            type="button"
                            onClick={() => formatText('formatBlock', 'p')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                        >
                            P
                        </button>
                        <div className="border-l border-gray-300 mx-1"></div>
                        <button
                            type="button"
                            onClick={() => formatText('insertUnorderedList')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                        >
                            • List
                        </button>
                        <button
                            type="button"
                            onClick={() => formatText('insertOrderedList')}
                            className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                        >
                            1. List
                        </button>
                    </div>

                    {/* Content Editor */}
                    <div
                        ref={contentRef}
                        contentEditable
                        onInput={handleContentChange}
                        className="min-h-96 p-4 border border-gray-300 border-t-0 rounded-b-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none bg-white"
                        style={{ whiteSpace: 'pre-wrap' }}
                        data-placeholder="Start writing your blog content here..."
                    />
                </div>

                {/* Submit Button */}
                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {submitting ? 'Submitting...' : 'Submit Blog'}
                    </button>
                    
                    <button
                        type="button"
                        onClick={() => {
                            setTitle('');
                            setContent('');
                            setImage('');
                            if (contentRef.current) {
                                contentRef.current.innerHTML = '';
                            }
                        }}
                        className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium"
                    >
                        Clear All
                    </button>
                </div>
            </form>

            <style jsx>{`
                [contenteditable]:empty:before {
                    content: attr(data-placeholder);
                    color: #9ca3af;
                    font-style: italic;
                }
                [contenteditable]:focus:before {
                    content: "";
                }
            `}</style>
        </div>
    );
};

export default WriteBlog;