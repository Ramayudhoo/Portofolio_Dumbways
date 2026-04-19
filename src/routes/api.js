const express = require('express');
const router = express.Router();

const { getProject } = require('../controllers/projectController');
const { getExperiences } = require('../controllers/experienceController');

// API routes untuk homepage (diambil via fetch/JS)
router.get('/experiences', getExperiences);
router.get('/projects', getProject);

module.exports = router;
