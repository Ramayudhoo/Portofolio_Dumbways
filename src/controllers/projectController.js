const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const dataPath = path.join(__dirname, '../data/projects.json');

function readData() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// GET /api/projects — untuk homepage
exports.getProject = (req, res) => {
  const projects = readData();
  res.status(200).json({ status: 'success', data: projects });
};

// GET /admin/project/add
exports.showAddForm = (req, res) => {
  res.render('admin/project-form', {
    layout: 'layouts/admin',
    title: 'Tambah Project',
    action: '/admin/project/add',
    project: {},
    error: req.flash('error'),
    success: req.flash('success'),
  });
};

// POST /admin/project/add
exports.addProject = (req, res) => {
  const { title, description, github_link, demo_link } = req.body;
  if (!title || !description) {
    req.flash('error', 'Title dan description wajib diisi!');
    return res.redirect('/admin/project/add');
  }
  const image = req.file ? `/uploads/${req.file.filename}` : '';
  const projects = readData();
  projects.push({ id: uuidv4(), title, description, image, github_link: github_link || '', demo_link: demo_link || '' });
  writeData(projects);
  req.flash('success', 'Project berhasil ditambahkan!');
  res.redirect('/admin');
};

// GET /admin/project/edit/:id
exports.showEditForm = (req, res) => {
  const projects = readData();
  const project = projects.find(p => p.id === req.params.id);
  if (!project) {
    req.flash('error', 'Data tidak ditemukan.');
    return res.redirect('/admin');
  }
  res.render('admin/project-form', {
    layout: 'layouts/admin',
    title: 'Edit Project',
    action: `/admin/project/edit/${req.params.id}`,
    project,
    error: req.flash('error'),
    success: req.flash('success'),
  });
};

// POST /admin/project/edit/:id
exports.editProject = (req, res) => {
  const { title, description, github_link, demo_link } = req.body;
  if (!title || !description) {
    req.flash('error', 'Title dan description wajib diisi!');
    return res.redirect(`/admin/project/edit/${req.params.id}`);
  }
  const projects = readData();
  const index = projects.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    req.flash('error', 'Data tidak ditemukan.');
    return res.redirect('/admin');
  }
  // Kalau ada file baru diupload, pakai yang baru. Kalau tidak, pakai yang lama.
  const image = req.file ? `/uploads/${req.file.filename}` : projects[index].image;
  projects[index] = { id: req.params.id, title, description, image, github_link: github_link || '', demo_link: demo_link || '' };
  writeData(projects);
  req.flash('success', 'Project berhasil diupdate!');
  res.redirect('/admin');
};

// POST /admin/project/delete/:id
exports.deleteProject = (req, res) => {
  let projects = readData();
  projects = projects.filter(p => p.id !== req.params.id);
  writeData(projects);
  req.flash('success', 'Project berhasil dihapus!');
  res.redirect('/admin');
};
