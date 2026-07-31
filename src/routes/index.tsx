import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from '../pages/home/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import Profile from '../pages/auth/Profile';
import CategoryList from '../pages/categories/CategoryList';
import SubcategoryList from '../pages/categories/SubcategoryList';
import ProductListByCategory from '../pages/categories/ProductListByCategory';
import ProductDetail from '../pages/products/ProductDetail';
import Cart from '../pages/cart/Cart';
import NotFound from '../pages/NotFound';
import About from '../pages/cms/About';
import Contact from '../pages/cms/Contact';
import FAQ from '../pages/cms/FAQ';
import Privacy from '../pages/cms/Privacy';
import Terms from '../pages/cms/Terms';

const AppRoutes: React.FC = () => {
  return (
      <Routes>
        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<Profile />} />

        {/* Home */}
        <Route path="/" element={<Home />} />
         <Route path="/cart" element={<Cart />} />

        {/* Categories */}
        <Route path="/categories" element={<CategoryList />} />
        <Route path="/categories/:categoryId" element={<SubcategoryList />} />
        <Route path="/categories/:categoryId/subcategories/:subcategoryId" element={<ProductListByCategory />} />

        {/* Products */}
        <Route path="/products/:id" element={<ProductDetail />} />

        {/* CMS */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
  );
};

export { AppRoutes };
