import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import { Toaster } from "react-hot-toast";
import Footer from './components/Footer';
import { useAppContext } from './context/AppContext';
import Login from './components/Login';
import ForArtisans from "./pages/ForArtisans";
import Sustainability from "./pages/Sustainability";
import AllProducts from './pages/AllProducts';
import ProductCategory from './pages/ProductCategory';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import AddAddress from './pages/AddAddress';
import MyOrders from './pages/MyOrders';
import About from "./pages/About";
import SellerLogin from './components/seller/SellerLogin';
import Mission from './pages/mission'; 
import ProducerForm from './pages/producerform';
import SellerLayout from './pages/seller/SellerLayout';
import AdminApplications from "./pages/seller/AdminApplications";
import AddProduct from './pages/seller/AddProduct';
import ProductList from './pages/seller/ProductList';
import ApprovedProducers from './pages/seller/ApprovedProducers';
import HowItWorks from "./pages/HowItWorks";
import RejectedProducers from './pages/seller/RejectedProducers';
import Orders from './pages/seller/Orders';
import Loading from './components/Loading';
import NewsletterSubscribers from './pages/seller/NewsletterSubscribers';
import SendNewsletter from './pages/seller/SendNewsletter';
import ProducerLogin from './pages/producer/ProducerLogin';
import ProducerDashboard from './pages/producer/ProducerDashboard';
import ProducerLayout from './pages/producer/ProducerLayout';
import ProducerAddProduct from './pages/producer/AddProduct';
import MyProducts from './pages/producer/MyProducts';
import ManageProducers from './pages/seller/ManageProducers';
import EcoJourney from './pages/EcoJourney';
import BlogPost from './pages/BlogPost';
import AllBlogs from './pages/AllBlogs';
import WriteBlog from './pages/producer/WriteBlog';
import MyBlogs from './pages/producer/MyBlogs';
import ReviewBlogs from './pages/seller/ReviewBlogs';

const App = () => {

  const location = useLocation();
  const isSellerPath = location.pathname.includes("seller");
  const isHomePage = location.pathname === "/"; // ✅ ADD THIS

  const {showUserLogin, isSeller, isProducer} = useAppContext()

  return (
    <div className='text-default min-h-screen text-gray-700 bg-brand-cream'>

     {isSellerPath ? null : <Navbar/>} 
     {showUserLogin ? <Login/> : null}

     <Toaster />

      {/* ✅ FIXED WRAPPER */}
      <div className={`${isSellerPath || isHomePage ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/products' element={<AllProducts/>} />
          <Route path='/products/:category' element={<ProductCategory/>} />
          <Route path='/products/:category/:id' element={<ProductDetails/>} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />

          <Route path="/mission" element={<Mission />} />
          <Route path='/producerform' element={<ProducerForm />} />
          <Route path='/eco-journey' element={<EcoJourney />} />
          <Route path='/blogs' element={<AllBlogs />} />
          <Route path='/blog/:id' element={<BlogPost />} />
          <Route path="/for-artisans" element={<ForArtisans />} />
          <Route path="/sustainability" element={<Sustainability />} />

          <Route path='/cart' element={<Cart/>} />
          <Route path='/add-address' element={<AddAddress/>} />
          <Route path='/my-orders' element={<MyOrders/>} />
          <Route path='/loader' element={<Loading/>} />
          <Route path='/producer-login' element={<ProducerLogin/>} />

          <Route path='/producer' element={isProducer ? <ProducerLayout/> : <ProducerLogin/>}>
            <Route index element={isProducer ? <ProducerDashboard/> : null} />
            <Route path="add-product" element={<ProducerAddProduct/>} />
            <Route path="my-products" element={<MyProducts/>} />
            <Route path="write-blog" element={<WriteBlog/>} />
            <Route path="my-blogs" element={<MyBlogs/>} />
          </Route>

          <Route path='/seller' element={isSeller ? <SellerLayout/> : <SellerLogin/>}>
            <Route index element={isSeller ? <AddProduct/> : null} />
            <Route path="/seller/producer-applications" element={<AdminApplications />} />
            <Route path="/seller/approved-producers" element={<ApprovedProducers />} />
            <Route path="/seller/rejected-producers" element={<RejectedProducers />} />
            <Route path="/seller/manage-producers" element={<ManageProducers />} />
            <Route path="/seller/newsletter-subscribers" element={<NewsletterSubscribers />} />
            <Route path="/seller/send-newsletter" element={<SendNewsletter />} />
            <Route path="/seller/review-blogs" element={<ReviewBlogs />} />
            <Route path='product-list' element={<ProductList/>} />
            <Route path='orders' element={<Orders/>} />
          </Route>
        </Routes>

      </div>

     {!isSellerPath && <Footer/>}
    </div>
  )
}

export default App