const express = require('express');
const app = express();
const path = require('path');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
require('dotenv').config();

// Simple in-memory product catalog for the demo
const products = [
    { id: 'p1', name: 'Wool Winter Coat', price: 89.99, desc: 'Warm and elegant wool coat for cold days.', img: 'https://via.placeholder.com/400x260?text=Wool+Coat' },
    { id: 'p2', name: 'Knitted Scarf', price: 19.99, desc: 'Hand-knitted scarf in soft merino wool.', img: 'https://via.placeholder.com/400x260?text=Scarf' },
    { id: 'p3', name: 'Leather Boots', price: 129.99, desc: 'Durable leather boots with insulated lining.', img: 'https://via.placeholder.com/400x260?text=Boots' },
    { id: 'p4', name: 'Beanie Hat', price: 12.99, desc: 'Cozy beanie with a snug fit.', img: 'https://via.placeholder.com/400x260?text=Beanie' },
];

// Setup EJS (Template Engine)
app.set('view engine', 'ejs');
// Ensure Express looks for views in the project's `views` folder
app.set('views', path.join(__dirname, 'views'));

// Make the "public" folder accessible for CSS/Images
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Simple request logger to help diagnose browser requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});

// Session + Passport setup (required for persistent login)
app.use(session({
    secret: process.env.SESSION_SECRET || 'dev-secret',
    resave: false,
    saveUninitialized: false,
}));
app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

// Configure Google strategy only if env vars are present
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback'
    }, (accessToken, refreshToken, profile, done) => {
        return done(null, profile);
    }));
} else {
    console.warn('Google OAuth not configured. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to enable real Gmail sign-in.');
}

// ROUTES
app.get('/', (req, res) => {
    // Render home page with store name `7elma` and product list
    console.log('Rendering / with products count =', products.length);
    res.render('home', { storeName: '7elma', products: products });
});

// Login page
app.get('/login', (req, res) => {
    res.render('login', { googleEnabled: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) });
});

// Start Google OAuth flow (if enabled)
app.get('/auth/google', (req, res, next) => {
    if (!process.env.GOOGLE_CLIENT_ID) return res.redirect('/login');
    passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
});

// OAuth callback
app.get('/auth/google/callback', (req, res, next) => {
    if (!process.env.GOOGLE_CLIENT_ID) return res.redirect('/login');
    passport.authenticate('google', { failureRedirect: '/login' })(req, res, () => {
        res.redirect('/profile');
    });
});

// Profile (protected)
app.get('/profile', (req, res) => {
    if (!req.user) return res.redirect('/login');
    res.render('profile', { user: req.user });
});

// Logout
app.get('/logout', (req, res) => {
    req.logout(() => {
        res.redirect('/');
    });
});

// Order page: show form for a selected product (via ?id=)
app.get('/order', (req, res) => {
    const id = req.query.id;
    const product = products.find(p => p.id === id) || products[0];
    res.render('order', { storeName: '7elma', product });
});

// Handle order submission
app.post('/order', (req, res) => {
    const { productId, name, email, quantity } = req.body;
    const product = products.find(p => p.id === productId) || products[0];
    const order = {
        id: `ord_${Date.now()}`,
        product: { id: product.id, name: product.name, price: product.price },
        customer: { name, email },
        quantity: Number(quantity) || 1,
        total: ((Number(quantity) || 1) * product.price).toFixed(2)
    };
    // For demo, we just render a confirmation page. A real app would persist the order.
    res.render('confirmation', { storeName: '7elma', order });
});

// Generic error handler that logs stack and shows it in the response (helpful for debugging)
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).send(`<h1>Server Error</h1><pre>${err.stack}</pre>`);
});
const multer = require('multer');

app.listen(3000, () => {
    console.log('Project is running on http://localhost:3000');
});
