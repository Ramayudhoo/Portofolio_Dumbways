const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const dataPath = path.join(__dirname, '../data/experiences.json');

function readData() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// GET /api/experiences — untuk homepage
exports.getExperiences = (req, res) => {
  const experiences = readData();
  res.status(200).json({ status: 'success', data: experiences });
};

// GET /admin/experience/add
exports.showAddForm = (req, res) => {
  res.render('admin/experience-form', {
    layout: 'layouts/admin',
    title: 'Tambah Experience',
    action: '/admin/experience/add',
    experience: {},
    error: req.flash('error'),
    success: req.flash('success'),
  });
};

// POST /admin/experience/add
exports.addExperience = (req, res) => {
  const { title, company, duration, description } = req.body;
  if (!title || !company || !duration || !description) {
    req.flash('error', 'Semua field wajib diisi!');
    return res.redirect('/admin/experience/add');
  }
  const experiences = readData();
  experiences.push({ id: uuidv4(), title, company, duration, description });
  writeData(experiences);
  req.flash('success', 'Experience berhasil ditambahkan!');
  res.redirect('/admin');
};

// GET /admin/experience/edit/:id
exports.showEditForm = (req, res) => {
  const experiences = readData();
  const experience = experiences.find(e => e.id === req.params.id);
  if (!experience) {
    req.flash('error', 'Data tidak ditemukan.');
    return res.redirect('/admin');
  }
  res.render('admin/experience-form', {
    layout: 'layouts/admin',
    title: 'Edit Experience',
    action: `/admin/experience/edit/${req.params.id}`,
    experience,
    error: req.flash('error'),
    success: req.flash('success'),
  });
};

// POST /admin/experience/edit/:id
exports.editExperience = (req, res) => {
  const { title, company, duration, description } = req.body;
  if (!title || !company || !duration || !description) {
    req.flash('error', 'Semua field wajib diisi!');
    return res.redirect(`/admin/experience/edit/${req.params.id}`);
  }
  const experiences = readData();
  const index = experiences.findIndex(e => e.id === req.params.id);
  if (index === -1) {
    req.flash('error', 'Data tidak ditemukan.');
    return res.redirect('/admin');
  }
  experiences[index] = { id: req.params.id, title, company, duration, description };
  writeData(experiences);
  req.flash('success', 'Experience berhasil diupdate!');
  res.redirect('/admin');
};

// POST /admin/experience/delete/:id
exports.deleteExperience = (req, res) => {
  let experiences = readData();
  experiences = experiences.filter(e => e.id !== req.params.id);
  writeData(experiences);
  req.flash('success', 'Experience berhasil dihapus!');
  res.redirect('/admin');
};
