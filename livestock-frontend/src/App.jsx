import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/common/PrivateRoute';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Listings from './pages/Listings';
import ListingDetail from './pages/ListingDetail';

// Buyer Pages
import BuyerDashboard from './pages/buyer/Dashboard';
import Favorites from './pages/buyer/Favorites';

// Seller Pages
import SellerDashboard from './pages/seller/Dashboard';
import CreateListing from './pages/seller/CreateListing';
import EditListing from './pages/seller/EditListing';
import MyListings from './pages/seller/MyListings';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminListings from './pages/admin/Listings';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#1f2937',
                  color: '#fff',
                  borderRadius: '12px',
                  padding: '16px',
                },
                success: {
                  iconTheme: {
                    primary: '#22c55e',
                    secondary: '#fff',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/listings" element={<Listings />} />
              <Route path="/listings/:id" element={<ListingDetail />} />

              {/* Buyer Routes */}
              <Route path="/buyer/dashboard" element={
                <PrivateRoute allowedRoles={['buyer']}>
                  <BuyerDashboard />
                </PrivateRoute>
              } />
              <Route path="/buyer/favorites" element={
                <PrivateRoute allowedRoles={['buyer']}>
                  <Favorites />
                </PrivateRoute>
              } />

              {/* Seller Routes */}
              <Route path="/seller/dashboard" element={
                <PrivateRoute allowedRoles={['seller', 'admin']}>
                  <SellerDashboard />
                </PrivateRoute>
              } />
              <Route path="/seller/listings" element={
                <PrivateRoute allowedRoles={['seller', 'admin']}>
                  <MyListings />
                </PrivateRoute>
              } />
              <Route path="/seller/create" element={
                <PrivateRoute allowedRoles={['seller', 'admin']}>
                  <CreateListing />
                </PrivateRoute>
              } />
              <Route path="/seller/edit/:id" element={
                <PrivateRoute allowedRoles={['seller', 'admin']}>
                  <EditListing />
                </PrivateRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={
                <PrivateRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </PrivateRoute>
              } />
              <Route path="/admin/users" element={
                <PrivateRoute allowedRoles={['admin']}>
                  <AdminUsers />
                </PrivateRoute>
              } />
              <Route path="/admin/listings" element={
                <PrivateRoute allowedRoles={['admin']}>
                  <AdminListings />
                </PrivateRoute>
              } />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;