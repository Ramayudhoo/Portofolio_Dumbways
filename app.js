const express = require('express');
const app = express();
const path = require('path');
const hbs = require('hbs');
const session = require('express-session');
const flash = require('connect-flash');

const apiRoutes = require('./src/routes/api');
const adminRoutes = require('./src/routes/admin');

// Setup view engine
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
hbs.registerPartials(path.join(__dirname, 'views/partials'));

// Helper: nomor urut (index + 1)
hbs.registerHelper('inc', (value) => parseInt(value) + 1);

// Middleware body parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Session
app.use(session({
  secret: 'portfolio-admin-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 2 } // 2 jam
}));

// Flash messages
app.use(flash());

// Routes
app.use('/api', apiRoutes);
app.use('/admin', adminRoutes);

// Homepage
app.get('/', (req, res) => {
  res.render('index', {
    title: 'My Personal Website',
    layout: 'layouts/main',
  });
});

// Start server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
