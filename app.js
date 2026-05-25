require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');

// Route Imports
const authRoutes = require('./routes/authRoutes');
const citizenRoutes = require('./routes/citizenRoutes');
const adminRoutes = require('./routes/adminRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const marketplaceRoutes = require('./routes/marketplaceRoutes');
const { checkUser } = require('./middleware/authMiddleware');

const app = express();

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// View Engine
app.set('view engine', 'ejs');

// Connect Database
connectDB();

// Global middleware to check user
app.use(checkUser);

// Routes
app.get('/', (req, res) => res.render('home'));
app.use(authRoutes);
app.use('/citizen', citizenRoutes);
app.use('/admin', adminRoutes);
app.use('/doctor', doctorRoutes);
app.use('/marketplace', marketplaceRoutes);

// Fallback user dash redirect
app.get('/dashboard', (req, res) => {
    if (req.user) {
        if (req.user.role === 'citizen') return res.redirect('/citizen');
        if (req.user.role === 'admin') return res.redirect('/admin');
        if (req.user.role === 'doctor') return res.redirect('/doctor');
        if (req.user.role === 'seller') return res.redirect('/marketplace');
    }
    res.redirect('/login');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
