const path = require('path');
const fs = require('fs');

const expPath = path.join(__dirname, '../data/experiences.json');
const projPath = path.join(__dirname, '../data/projects.json');

// GET /admin — dashboard
exports.showDashboard = (req, res) => {
  const experiences = JSON.parse(fs.readFileSync(expPath, 'utf-8'));
  const projects = JSON.parse(fs.readFileSync(projPath, 'utf-8'));

  res.render('admin/dashboard', {
    layout: 'layouts/admin',
    title: 'Admin Dashboard',
    adminName: req.session.adminName,
    experiences,
    projects,
    error: req.flash('error'),
    success: req.flash('success'),
  });
};
