const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const { isAuthenticated } = require('../middleware/auth');
const authController = require('../controllers/authController');
const dashboardController = require('../controllers/dashboardController');
const experienceController = require('../controllers/experienceController');
const projectController = require('../controllers/projectController');

// Setup multer untuk upload gambar project
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../public/uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname.replace(/\s/g, '_');
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// ===== AUTH ROUTES =====
router.get('/login', authController.showLogin);
router.post('/login', authController.doLogin);
router.post('/logout', authController.doLogout);

// ===== DASHBOARD (perlu login) =====
router.get('/', isAuthenticated, dashboardController.showDashboard);

// ===== EXPERIENCE CRUD =====
router.get('/experience/add', isAuthenticated, experienceController.showAddForm);
router.post('/experience/add', isAuthenticated, experienceController.addExperience);
router.get('/experience/edit/:id', isAuthenticated, experienceController.showEditForm);
router.post('/experience/edit/:id', isAuthenticated, experienceController.editExperience);
router.post('/experience/delete/:id', isAuthenticated, experienceController.deleteExperience);

// ===== PROJECT CRUD =====
router.get('/project/add', isAuthenticated, projectController.showAddForm);
router.post('/project/add', isAuthenticated, upload.single('image'), projectController.addProject);
router.get('/project/edit/:id', isAuthenticated, projectController.showEditForm);
router.post('/project/edit/:id', isAuthenticated, upload.single('image'), projectController.editProject);
router.post('/project/delete/:id', isAuthenticated, projectController.deleteProject);

module.exports = router;
