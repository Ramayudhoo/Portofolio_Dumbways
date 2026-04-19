// Middleware: cek apakah user sudah login
function isAuthenticated(req, res, next) {
  if (req.session && req.session.isAdmin) {
    return next();
  }
  req.flash('error', 'Kamu harus login dulu untuk mengakses halaman ini.');
  res.redirect('/admin/login');
}

module.exports = { isAuthenticated };
