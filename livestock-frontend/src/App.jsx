import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/common/PrivateRoute';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

import Login from './pages/Login';

// Placeholder components
const Home = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Welcome to LiveTrade</h1></div>;
const Register = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Register</h1></div>;
const Listings = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Listings</h1></div>;
const ListingDetail = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Listing Detail</h1></div>;
const BuyerDashboard = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Buyer Dashboard</h1></div>;
const Favorites = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Favorites</h1></div>;
const SellerDashboard = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Seller Dashboard</h1></div>;
const CreateListing = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Create Listing</h1></div>;
const EditListing = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Edit Listing</h1></div>;
const MyListings = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">My Listings</h1></div>;
const AdminDashboard = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Admin Dashboard</h1></div>;
const AdminUsers = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Admin Users</h1></div>;
const AdminListings = () => <div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold">Admin Listings</h1></div>;

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Toaster position="top-right" />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/listings" element={<Listings />} />
              <Route path="/listings/:id" element={<ListingDetail />} />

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
