import React, { useState, useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { Edit3, Trash2, Package, Save, X, Tag, Plus } from 'lucide-react'

const MyProducts = () => {
    const { currency, axios } = useAppContext()
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [editingStock, setEditingStock] = useState(null)
    const [stockValue, setStockValue] = useState('')
    const [editingOffer, setEditingOffer] = useState(null)
    const [offerValue, setOfferValue] = useState('')
    const [deleting, setDeleting] = useState(null)

    const fetchMyProducts = async () => {
        try {
            setLoading(true)
            const { data } = await axios.get('/api/producer/my-products')
            if (data.success) {
                setProducts(data.products)
            } else {
                toast.error(data.message || 'Failed to fetch products')
            }
        } catch (error) {
            console.error('Error fetching products:', error)
            toast.error('Failed to load products')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMyProducts()
    }, [])

    const updateStockQuantity = async (id, newStock) => {
        try {
            const { data } = await axios.post('/api/producer/update-stock', { id, stock: newStock })
            if (data.success) {
                fetchMyProducts()
                toast.success('Stock quantity updated successfully')
                setEditingStock(null)
                setStockValue('')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const updateOfferPrice = async (id, newOfferPrice) => {
        try {
            const { data } = await axios.post('/api/producer/update-offer', { id, offerPrice: newOfferPrice })
            if (data.success) {
                fetchMyProducts()
                toast.success('Offer price updated successfully')
                setEditingOffer(null)
                setOfferValue('')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const deleteProduct = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            return
        }

        try {
            setDeleting(id)
            const { data } = await axios.delete(`/api/producer/delete-product/${id}`)
            if (data.success) {
                fetchMyProducts()
                toast.success('Product deleted successfully')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        } finally {
            setDeleting(null)
        }
    }

    const startEditingStock = (product) => {
        setEditingStock(product._id)
        setStockValue(product.stock.toString())
    }

    const cancelEditingStock = () => {
        setEditingStock(null)
        setStockValue('')
    }

    const saveStockQuantity = (id) => {
        const newStock = parseInt(stockValue, 10)
        if (isNaN(newStock) || newStock < 0) {
            toast.error('Please enter a valid stock quantity')
            return
        }
        updateStockQuantity(id, newStock)
    }

    const startEditingOffer = (product) => {
        setEditingOffer(product._id)
        setOfferValue(product.offerPrice.toString())
    }

    const cancelEditingOffer = () => {
        setEditingOffer(null)
        setOfferValue('')
    }

    const saveOfferPrice = (id) => {
        const newOffer = parseFloat(offerValue)
        if (isNaN(newOffer) || newOffer < 0) {
            toast.error('Please enter a valid offer price')
            return
        }
        updateOfferPrice(id, newOffer)
    }

    if (loading) {
        return (
            <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                    <Package className="w-6 h-6 text-green-600" />
                    <h1 className="text-2xl font-bold text-gray-800">My Products</h1>
                </div>
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <Package className="w-6 h-6 text-green-600" />
                    <h1 className="text-2xl font-bold text-gray-800">My Products</h1>
                </div>
                <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-lg">
                    <Package className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-600">{products.length} Products</span>
                </div>
            </div>

            {products.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-500 mb-2">No Products Yet</h3>
                    <p className="text-gray-400 mb-4">You haven't added any products yet. Start by adding your first product.</p>
                    <button 
                        onClick={() => window.location.href = '/producer/add-product'}
                        className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Add Product
                    </button>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Product</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Category</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Original Price</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Offer Price</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-700">Stock</th>
                                    <th className="text-center py-4 px-6 font-semibold text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product, index) => (
                                    <tr key={product._id} className={`border-b hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 border border-gray-200 rounded-lg overflow-hidden flex items-center justify-center bg-gray-50">
                                                    <img 
                                                        src={product.image[0]} 
                                                        alt={product.name}
                                                        className="max-w-full max-h-full object-contain"
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-800 max-w-48 truncate">{product.name}</h3>
                                                    <p className="text-sm text-gray-500 mt-1">Added on {new Date(product.createdAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-gray-700">{product.category}</td>
                                        <td className="py-4 px-6">
                                            <span className="text-gray-500 line-through">{currency}{product.price}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            {editingOffer === product._id ? (
                                                <div className="flex items-center gap-2">
                                                    <div className="flex items-center">
                                                        <span className="text-gray-500 mr-1">{currency}</span>
                                                        <input
                                                            type="number"
                                                            value={offerValue}
                                                            onChange={(e) => setOfferValue(e.target.value)}
                                                            className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                                                            min="0"
                                                            step="0.01"
                                                        />
                                                    </div>
                                                    <button
                                                        onClick={() => saveOfferPrice(product._id)}
                                                        className="text-green-600 hover:text-green-700"
                                                    >
                                                        <Save className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={cancelEditingOffer}
                                                        className="text-red-600 hover:text-red-700"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium text-green-600">{currency}{product.offerPrice}</span>
                                                    <button
                                                        onClick={() => startEditingOffer(product)}
                                                        className="text-blue-600 hover:text-blue-700"
                                                        title="Edit offer price"
                                                    >
                                                        <Tag className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-4 px-6">
                                            {editingStock === product._id ? (
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="number"
                                                        value={stockValue}
                                                        onChange={(e) => setStockValue(e.target.value)}
                                                        className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                                                        min="0"
                                                    />
                                                    <button
                                                        onClick={() => saveStockQuantity(product._id)}
                                                        className="text-green-600 hover:text-green-700"
                                                    >
                                                        <Save className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={cancelEditingStock}
                                                        className="text-red-600 hover:text-red-700"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-2">
                                                    <span className={`font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                        {product.stock || 0}
                                                    </span>
                                                    <button
                                                        onClick={() => startEditingStock(product)}
                                                        className="text-blue-600 hover:text-blue-700"
                                                        title="Edit stock quantity"
                                                    >
                                                        <Edit3 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-4 px-6 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() => deleteProduct(product._id)}
                                                    disabled={deleting === product._id}
                                                    className="text-red-600 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                                    title="Delete product"
                                                >
                                                    {deleting === product._id ? (
                                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                                                    ) : (
                                                        <Trash2 className="w-4 h-4" />
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}

export default MyProducts