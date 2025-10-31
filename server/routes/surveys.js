const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createSurvey,
  getAll,
  getById,
  updateSurvey,
  deleteSurvey,
} = require('../controllers/surveyController');

router.post('/', auth, createSurvey);
router.get('/', auth, getAll);
router.get('/:id', auth, getById);
router.put('/:id', auth, updateSurvey);
router.delete('/:id', auth, deleteSurvey);

module.exports = router;
