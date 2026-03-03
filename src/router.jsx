// src/routes/routes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './Layouts/Layout';

// Pages
import Home from './Pages/Home';
import About from './Pages/About';
import Products from './Pages/Products';
import Solutions from './Pages/Solutions';
import News from './Pages/News';
import Service from './Pages/Service';
import Contact from './Pages/Contact';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Home page with full-width hero */}
      <Route 
        path="/" 
        element={
          <Layout fullWidth={true}>
            <Home />
          </Layout>
        } 
      />
      
      {/* About page */}
      <Route 
        path="/about" 
        element={
          <Layout>
            <About />
          </Layout>
        } 
      />
      
      {/* Products page */}
      <Route 
        path="/products" 
        element={
          <Layout>
            <Products />
          </Layout>
        } 
      />
      
      {/* Solutions & Cases page */}
      <Route 
        path="/solutions" 
        element={
          <Layout>
            <Solutions />
          </Layout>
        } 
      />
      
      {/* News page */}
      <Route 
        path="/news" 
        element={
          <Layout>
            <News />
          </Layout>
        } 
      />
      
      {/* Service page */}
      <Route 
        path="/service" 
        element={
          <Layout>
            <Service />
          </Layout>
        } 
      />
      
      {/* Contact page */}
      <Route 
        path="/contact" 
        element={
          <Layout>
            <Contact />
          </Layout>
        } 
      />
      
      {/* 404 Not Found - Optional */}
      <Route 
        path="*" 
        element={
          <Layout>
            <div className="min-h-screen pt-24 px-6 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-8">Page Not Found</p>
                <a href="/" className="btn bg-gradient-to-r from-yellow-400 to-black text-white px-8 py-3 rounded-full">
                  Go Home
                </a>
              </div>
            </div>
          </Layout>
        } 
      />
    </Routes>
  );
};

export default AppRoutes;