const path = require('path');
const fs = require('fs');

const adminPath = path.join(__dirname, '../data/admin.json');

// GET /admin/login
exports.showLogin = (req, res) => {
  if (req.session.isAdmin) return res.redirect('/admin');

  res.render('admin/login', {
    layout: 'layouts/admin',
    title: 'Admin Login',
    error: req.flash('error'),
    success: req.flash('success'),
  });
};

// POST /admin/login
exports.doLogin = (req, res) => {
  const { username, password } = req.body;
  const admin = JSON.parse(fs.readFileSync(adminPath, 'utf-8'));

  if (!username || !password) {
    req.flash('error', 'Username dan password wajib diisi!');
    return res.redirect('/admin/login');
  }

  if (username === admin.username && password === admin.password) {
    req.session.isAdmin = true;
    req.session.adminName = username;
    req.flash('success', 'Selamat datang, ' + username + '!');
    return res.redirect('/admin');
  }

  req.flash('error', 'Username atau password salah!');
  res.redirect('/admin/login');
};

// POST /admin/logout
exports.doLogout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
};
